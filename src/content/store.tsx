// Keeps the app's content fresh:
//  1. On launch, show the content saved from last time right away (or the starter content).
//  2. In the background, download the latest events and news and swap them in.
//  3. Do it again whenever the app comes back to the foreground after a while.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';

import { isUpcoming, eventStart } from '@/lib/dates';
import { SEED } from './seed';
import { source } from './sources';
import type { ArticleDetail, Content, EventDetail, NewsItem, TypEvent } from './types';

const KEY = 'typ.content.v1';
const DETAIL_KEY = (kind: string, slug: string) => `typ.${kind}.v1.${slug}`;
const REFRESH_AFTER_MS = 10 * 60 * 1000;

type Status = 'loading-cache' | 'refreshing' | 'ready' | 'offline';

type Ctx = {
  content: Content;
  status: Status;
  /** true once saved content (or starter content) is on screen */
  hydrated: boolean;
  /** true once the first background refresh has finished, either way */
  firstRefreshDone: boolean;
  refresh: () => Promise<void>;
  upcoming: TypEvent[];
  past: TypEvent[];
};

const ContentContext = createContext<Ctx | null>(null);

/** Keep bundled images for starter articles when the website version has none. */
function mergeNews(fresh: NewsItem[]): NewsItem[] {
  const seedImages = new Map(SEED.news.map((n) => [n.slug, n.image]));
  return fresh.map((n) => (n.image ? n : { ...n, image: seedImages.get(n.slug) }));
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content>(SEED);
  const [status, setStatus] = useState<Status>('loading-cache');
  const [hydrated, setHydrated] = useState(false);
  const [firstRefreshDone, setFirstRefreshDone] = useState(false);
  const lastRefresh = useRef(0);
  const inFlight = useRef<Promise<void> | null>(null);

  const refresh = useCallback(() => {
    if (inFlight.current) return inFlight.current;
    const run = (async () => {
      setStatus('refreshing');
      try {
        const fresh = await source.loadContent();
        // Only accept a download that actually found things; otherwise keep what we have.
        if (fresh.events.length === 0 && fresh.news.length === 0) throw new Error('No content found');
        setContent((prev) => {
          const next: Content = {
            events: fresh.events.length ? fresh.events : prev.events,
            news: fresh.news.length ? mergeNews(fresh.news) : prev.news,
            fetchedAt: Date.now(),
          };
          AsyncStorage.setItem(KEY, JSON.stringify({ ...next, news: next.news.map((n) => (typeof n.image === 'string' ? n : { ...n, image: undefined })) })).catch(() => {});
          return next;
        });
        setStatus('ready');
      } catch (e) {
        if (__DEV__) console.log('[content] refresh failed, keeping saved content:', String(e));
        setStatus('offline');
      } finally {
        lastRefresh.current = Date.now();
        inFlight.current = null;
        setFirstRefreshDone(true);
      }
    })();
    inFlight.current = run;
    return run;
  }, []);

  // 1 + 2: load saved content, then refresh in the background.
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) {
          const saved = JSON.parse(raw) as Content;
          if (Array.isArray(saved.events) && Array.isArray(saved.news)) {
            setContent({ ...saved, news: mergeNews(saved.news) });
          }
        }
      } catch {
        // ignore a corrupt cache; starter content stays
      }
      setHydrated(true);
      refresh();
    })();
  }, [refresh]);

  // 3: refresh when the app returns to the foreground.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active' && Date.now() - lastRefresh.current > REFRESH_AFTER_MS) refresh();
    });
    return () => sub.remove();
  }, [refresh]);

  const value = useMemo<Ctx>(() => {
    const now = new Date();
    const sorted = [...content.events].sort((a, b) => eventStart(a).getTime() - eventStart(b).getTime());
    return {
      content, status, hydrated, firstRefreshDone, refresh,
      upcoming: sorted.filter((e) => isUpcoming(e, now)),
      past: sorted.filter((e) => !isUpcoming(e, now)).reverse(),
    };
  }, [content, status, hydrated, firstRefreshDone, refresh]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be inside ContentProvider');
  return ctx;
}

/** Loads an event's or article's own page (cached). Returns undefined until it arrives. */
function useDetail<T>(kind: 'event' | 'article', slug: string | undefined, load: (slug: string) => Promise<T>) {
  const [data, setData] = useState<T | undefined>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!slug) return;
    let alive = true;
    setData(undefined);
    setFailed(false);
    const key = DETAIL_KEY(kind, slug);
    AsyncStorage.getItem(key)
      .then((raw) => { if (alive && raw) setData(JSON.parse(raw)); })
      .catch(() => {});
    load(slug)
      .then((fresh) => {
        if (!alive) return;
        setData(fresh);
        AsyncStorage.setItem(key, JSON.stringify(fresh)).catch(() => {});
      })
      .catch(() => alive && setFailed(true));
    return () => { alive = false; };
  }, [kind, slug, load]);
  return { data, failed };
}

export const useEventDetail = (slug?: string) => useDetail<EventDetail>('event', slug, source.loadEvent);
export const useArticle = (slug?: string) => useDetail<ArticleDetail>('article', slug, source.loadArticle);
