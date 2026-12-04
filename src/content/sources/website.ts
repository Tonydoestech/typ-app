// Reads the public TYP website. No keys or accounts needed.
import { parseArticlePage, parseEventPage, parseEventsPage, parseNewsPage } from '../parse';
import { SITE } from '../static';
import type { ContentSource, NewsItem } from '../types';

async function getHtml(path: string): Promise<string> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(SITE + path, { signal: ctrl.signal, headers: { Accept: 'text/html' } });
    if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

/** The newsroom list may not include thumbnails; fill the first few from each article's share image. */
async function addThumbnails(news: NewsItem[], count = 8): Promise<NewsItem[]> {
  const targets = news.slice(0, count).filter((n) => !n.image);
  const found = await Promise.allSettled(targets.map((n) => getHtml(`/article/${n.slug}`).then((h) => parseArticlePage(h, SITE).image)));
  const bySlug = new Map<string, string>();
  targets.forEach((n, i) => {
    const r = found[i];
    if (r.status === 'fulfilled' && r.value) bySlug.set(n.slug, r.value);
  });
  return news.map((n) => (bySlug.has(n.slug) ? { ...n, image: bySlug.get(n.slug) } : n));
}

export const websiteSource: ContentSource = {
  name: 'website',
  async loadContent() {
    const [eventsHtml, newsHtml] = await Promise.all([getHtml('/resources/events'), getHtml('/resources/newsroom')]);
    const events = parseEventsPage(eventsHtml);
    const news = await addThumbnails(parseNewsPage(newsHtml, SITE));
    return { events, news };
  },
  async loadEvent(slug) {
    return parseEventPage(await getHtml(`/event/${slug}`), SITE);
  },
  async loadArticle(slug) {
    return parseArticlePage(await getHtml(`/article/${slug}`), SITE);
  },
};
