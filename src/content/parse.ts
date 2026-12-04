// Turns the public TYP website pages (Webflow) into app content.
//
// We don't rely on Webflow CSS class names, which change whenever someone edits the site design.
// Instead we find each item by its link (/event/<slug> or /article/<slug>), take the text around it,
// and read the title, date, time and venue from that text. If the site changes so much that nothing
// can be read, the parsers return an empty list and the app keeps showing its last good content.
//
// Everything in this file is plain TypeScript with no React Native imports, so it can be checked
// with `npm run test:parser`.

import type { ArticleDetail, EventDetail, NewsItem, TypEvent } from './types';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const pad = (n: number) => String(n).padStart(2, '0');

// ---------- generic HTML helpers ----------

const ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…',
  rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', bull: '•', middot: '·', eacute: 'é', ouml: 'ö',
};

export function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, code: string) => {
    if (code[0] === '#') {
      const n = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[code.toLowerCase()] ?? m;
  });
}

/** HTML -> trimmed, non-empty text lines (one per block element). */
export function htmlToLines(html: string): string[] {
  const text = html
    .replace(/<(script|style|noscript|svg|template)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/?(div|p|h[1-6]|li|ul|ol|section|article|header|footer|a|figure|figcaption|blockquote|time|span|button)\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' ');
  return decodeEntities(text)
    .split('\n')
    .map((l) => l.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

/** Lowercase letters and digits only, accents removed. Used to compare titles with slugs. */
export function squash(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function attr(tag: string, name: string): string | undefined {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'));
  return m ? decodeEntities(m[2] ?? m[3] ?? '') : undefined;
}

export function metaContent(html: string, prop: string): string | undefined {
  const re = /<meta\b[^>]*>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const key = attr(m[0], 'property') ?? attr(m[0], 'name');
    if (key?.toLowerCase() === prop) return attr(m[0], 'content');
  }
  return undefined;
}

function absolute(url: string, base: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  if (url.startsWith('//')) return 'https:' + url;
  return base.replace(/\/$/, '') + (url.startsWith('/') ? url : '/' + url);
}

function isPlaceholderImage(src: string) {
  return /placeholder|\.svg(\?|$)/i.test(src);
}

/** First real image in a piece of HTML (skips Webflow placeholder SVGs and icons). */
function firstImage(html: string, base: string): string | undefined {
  const re = /<img\b[^>]*>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const src = attr(m[0], 'src');
    if (src && !src.startsWith('data:') && !isPlaceholderImage(src)) return absolute(src, base);
  }
  return undefined;
}

type Found = { slug: string; start: number; end: number };

/** Every link to `/<kind>/<slug>`, grouped by slug in page order, with the HTML that belongs to it. */
function itemsByLink(html: string, kind: 'event' | 'article'): { slug: string; chunk: string; pos: number }[] {
  const re = new RegExp(`<a\\b[^>]*href\\s*=\\s*["'](?:https?://[^"']*)?/${kind}/([a-z0-9\\-_%]+)/?["'][^>]*>`, 'gi');
  const hits: Found[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const close = html.indexOf('</a>', m.index);
    hits.push({ slug: decodeURIComponent(m[1]).toLowerCase(), start: m.index, end: close < 0 ? m.index + m[0].length : close + 4 });
  }
  // Group consecutive links to the same slug (image link + title link + "View details" link, etc.)
  const groups: { slug: string; first: number; last: number }[] = [];
  for (const h of hits) {
    const g = groups[groups.length - 1];
    if (g && g.slug === h.slug) g.last = h.end;
    else groups.push({ slug: h.slug, first: h.start, last: h.end });
  }
  return groups.map((g, i) => {
    // An item's text sits between the previous item's last link and the next item's first link.
    const from = i > 0 ? groups[i - 1].last : Math.max(0, g.first - 3000);
    const to = i < groups.length - 1 ? groups[i + 1].first : Math.min(html.length, g.last + 3000);
    return { slug: g.slug, chunk: html.slice(from, to), pos: g.first };
  });
}

function findTitleIndex(lines: string[], slug: string): number {
  const s = squash(slug);
  let best = -1;
  let bestScore = 0;
  lines.forEach((l, i) => {
    const q = squash(l);
    if (q.length < 4) return;
    let score = 0;
    if (q === s) score = 3;
    else if (s.startsWith(q) || q.startsWith(s)) score = 2;
    else if (q.length > 12 && (s.includes(q.slice(0, 12)))) score = 1;
    if (score > bestScore) { bestScore = score; best = i; }
  });
  return best;
}

/** "5:30 pm" / "5:30 PM" / "17:30" -> "17:30" */
export function to24h(s: string): string | undefined {
  const m = s.match(/(\d{1,2}):(\d{2})\s*([ap])\.?\s*m\b/i) ?? s.match(/\b(\d{1,2}):(\d{2})\b/);
  if (!m) return undefined;
  let h = Number(m[1]);
  const ap = m[3]?.toLowerCase();
  if (ap === 'p' && h < 12) h += 12;
  if (ap === 'a' && h === 12) h = 0;
  return `${pad(h)}:${m[2]}`;
}

function monthIndex(word: string): number {
  return MONTHS.indexOf(word.slice(0, 3).toLowerCase());
}

/** "Mar 25, 2026" / "March 25, 2026" -> "2026-03-25" */
export function parseLongDate(s: string): string | undefined {
  const m = s.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2}),?\s+(\d{4})\b/i);
  if (!m) return undefined;
  return `${m[3]}-${pad(monthIndex(m[1]) + 1)}-${pad(Number(m[2]))}`;
}

/** Venue line "Unicorn Zebra 82 South Stone Avenue, Tucson, AZ 85701" -> name + address */
export function splitVenue(line: string): { venue: string; address?: string } {
  const bullet = line.split(/\s*[•·|]\s*/);
  if (bullet.length > 1) return { venue: bullet[0], address: bullet.slice(1).join(', ') };
  const m = line.match(/^(.*?\D)\s+(\d+\s+.+)$/);
  if (m && /,/.test(m[2])) return { venue: m[1].trim(), address: m[2].trim() };
  return { venue: line };
}

/** Pick the year for a month/day with no year, given whether the event is upcoming or past. */
function inferYear(month: number, day: number, upcoming: boolean, now: Date): number {
  const y = now.getUTCFullYear();
  const today = Date.UTC(y, now.getUTCMonth(), now.getUTCDate());
  const cands = [y - 1, y, y + 1].map((yy) => ({ yy, t: Date.UTC(yy, month, day) }));
  if (upcoming) {
    const c = cands.find((c) => c.t >= today - 86400e3);
    return (c ?? cands[2]).yy;
  }
  const past = cands.filter((c) => c.t <= today + 86400e3);
  return (past[past.length - 1] ?? cands[0]).yy;
}

const EVENT_TYPES = /^(in[\s-]?person|webinar|virtual|online|hybrid)$/i;
const WEEKDAY = /^(mon|tue|wed|thu|fri|sat|sun)[a-z]*\.?,?$/i;

// ---------- events list (/resources/events) ----------

export function parseEventsPage(html: string, now = new Date()): TypEvent[] {
  const pastAt = html.search(/>\s*Past\s+Events\s*</i);
  const out: TypEvent[] = [];
  const seen = new Set<string>();
  for (const { slug, chunk, pos } of itemsByLink(html, 'event')) {
    if (seen.has(slug)) continue;
    const lines = htmlToLines(chunk);
    const ti = findTitleIndex(lines, slug);
    if (ti < 0) continue;
    const title = lines[ti];

    // Date: either one line with a year ("Dec 9, 2026") or separate lines (Wed / 09 / Dec)
    let date: string | undefined;
    const near = lines.slice(Math.max(0, ti - 6), ti + 8);
    for (const l of near) { date = parseLongDate(l); if (date) break; }
    if (!date) {
      const before = lines.slice(Math.max(0, ti - 6), ti);
      const joined = before.filter((l) => !WEEKDAY.test(l)).join(' ');
      const md = joined.match(/\b(\d{1,2})\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/i)
        ?? joined.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+(\d{1,2})\b/i);
      if (md) {
        const [day, mon] = /^\d/.test(md[1]) ? [Number(md[1]), md[2]] : [Number(md[2]), md[1]];
        const month = monthIndex(mon);
        const upcoming = pastAt < 0 || pos < pastAt;
        date = `${inferYear(month, day, upcoming, now)}-${pad(month + 1)}-${pad(day)}`;
      }
    }
    if (!date) continue;

    const after = lines.slice(ti + 1, ti + 8);
    const timeIdx = after.findIndex((l) => /\d{1,2}:\d{2}\s*[ap]\.?m/i.test(l));
    const time = timeIdx >= 0 ? to24h(after[timeIdx]) : undefined;
    const endMatch = timeIdx >= 0 ? after[timeIdx].match(/[–-]\s*(\d{1,2}:\d{2}\s*[ap]\.?m)/i) : null;
    const typeLine = after.find((l) => EVENT_TYPES.test(l));
    const type = typeLine ? (/person/i.test(typeLine) ? 'In Person' : /webinar/i.test(typeLine) ? 'Webinar' : typeLine) : 'In Person';
    const venueLine = after
      .slice(0, timeIdx >= 0 ? timeIdx : 4)
      .find((l) => !EVENT_TYPES.test(l) && !/view details|register|learn more/i.test(l) && l.length > 2);
    const { venue, address } = venueLine ? splitVenue(venueLine) : { venue: type === 'Webinar' ? 'Online' : 'Tucson', address: undefined };

    seen.add(slug);
    out.push({
      slug, title, date, time: time ?? '17:30', endTime: endMatch ? to24h(endMatch[1]) : undefined,
      type, venue, address,
    });
  }
  return out;
}

// ---------- newsroom list (/resources/newsroom) ----------

export function parseNewsPage(html: string, base: string): NewsItem[] {
  const out: NewsItem[] = [];
  const seen = new Set<string>();
  for (const { slug, chunk } of itemsByLink(html, 'article')) {
    if (seen.has(slug)) continue;
    const lines = htmlToLines(chunk);
    const ti = findTitleIndex(lines, slug);
    if (ti < 0) continue;
    let date: string | undefined;
    let di = -1;
    for (let i = Math.max(0, ti - 4); i < Math.min(lines.length, ti + 4); i++) {
      date = parseLongDate(lines[i]);
      if (date) { di = i; break; }
    }
    if (!date) continue;
    const catCandidates = lines.slice(Math.max(0, Math.min(ti, di) - 2), Math.min(ti, di));
    const category = catCandidates.reverse().find((l) => l.length < 40 && !parseLongDate(l) && !/read more/i.test(l)) ?? 'News';
    const excerptLine = lines.slice(ti + 1, ti + 4).find((l) => !parseLongDate(l) && !/^read more$/i.test(l) && l.length > 20) ?? '';
    seen.add(slug);
    out.push({
      slug,
      title: lines[ti],
      date,
      category,
      excerpt: excerptLine.replace(/\s*(…|\.\.\.)?\s*read more\s*$/i, '').trim(),
      image: firstImage(chunk, base),
    });
  }
  return out.sort((a, b) => b.date.localeCompare(a.date));
}

// ---------- detail pages ----------

const STOP_AT = /(More from the newsroom|See more events|Related (articles|events)|<footer\b)/i;

function bodyParagraphs(html: string): string[] {
  const h1 = html.search(/<\/h1>/i);
  let body = h1 >= 0 ? html.slice(h1) : html;
  const stop = body.search(STOP_AT);
  if (stop > 0) body = body.slice(0, stop);
  const out: string[] = [];
  const re = /<(p|li|h[2-4])\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body))) {
    const text = decodeEntities(m[2].replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
    if (text.length < 2) continue;
    const isList = m[1].toLowerCase() === 'li';
    out.push(isList ? `• ${text}` : text);
  }
  return out.filter((t, i) => out.indexOf(t) === i);
}

export function parseEventPage(html: string, base: string): EventDetail {
  const image = metaContent(html, 'og:image');
  // Register button: prefer a ticketing site, then any external link whose text says register/RSVP.
  let registerUrl: string | undefined;
  const re = /<a\b[^>]*href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const href = decodeEntities(m[1]);
    const text = m[2].replace(/<[^>]+>/g, ' ');
    if (/eventbrite|lu\.ma|joinit\.com\/.*event|zoom\.us|teams\.microsoft|forms\.gle|tickettailor/i.test(href)) { registerUrl = href; break; }
    if (!registerUrl && /^https?:/i.test(href) && /register|rsvp|save my spot|get tickets/i.test(text)) registerUrl = href;
  }
  return {
    image: image && !isPlaceholderImage(image) ? absolute(image, base) : undefined,
    registerUrl,
    paragraphs: bodyParagraphs(html).filter((p) => !/^(save my spot|register|rsvp)$/i.test(p)),
  };
}

export function parseArticlePage(html: string, base: string): ArticleDetail {
  const og = metaContent(html, 'og:image');
  const h1 = html.search(/<\/h1>/i);
  const image = og && !isPlaceholderImage(og) ? absolute(og, base) : firstImage(h1 >= 0 ? html.slice(h1) : html, base);
  return { image, paragraphs: bodyParagraphs(html) };
}
