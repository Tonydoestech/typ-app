// FUTURE: content from TYP's Webflow CMS, through a free Cloudflare Worker.
//
// The Worker holds TYP's Webflow API token (never put it in the app) and returns JSON in the
// same shapes as ../types.ts:
//   GET {WORKER}/content          -> { events: TypEvent[], news: NewsItem[] }
//   GET {WORKER}/events/{slug}    -> EventDetail
//   GET {WORKER}/articles/{slug}  -> ArticleDetail
//
// To switch the app over, set EXPO_PUBLIC_CONTENT_API_URL (see README). Nothing else changes.
import type { ContentSource } from '../types';

export function workerSource(baseUrl: string): ContentSource {
  const base = baseUrl.replace(/\/$/, '');
  const get = async <T>(path: string): Promise<T> => {
    const res = await fetch(base + path, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
    return (await res.json()) as T;
  };
  return {
    name: 'worker',
    loadContent: () => get('/content'),
    loadEvent: (slug) => get(`/events/${encodeURIComponent(slug)}`),
    loadArticle: (slug) => get(`/articles/${encodeURIComponent(slug)}`),
  };
}
