/** A remote image URL, or a bundled image from `require()` (a number). */
export type Img = string | number;

export type TypEvent = {
  slug: string;
  title: string;
  /** Local Arizona date, YYYY-MM-DD */
  date: string;
  /** Local Arizona start time, 24h HH:mm */
  time: string;
  /** Local Arizona end time, 24h HH:mm (optional) */
  endTime?: string;
  /** "In Person", "Webinar", ... */
  type: string;
  /** Venue name, e.g. "Unicorn Zebra" or "Microsoft Teams" */
  venue: string;
  /** Street address, when known */
  address?: string;
};

/** Extra event info that only the event's own page has. Loaded when the event is opened. */
export type EventDetail = {
  image?: string;
  registerUrl?: string;
  paragraphs: string[];
};

export type NewsItem = {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  category: string;
  excerpt: string;
  image?: Img;
};

/** Full article text. Loaded when the article is opened. */
export type ArticleDetail = {
  image?: string;
  paragraphs: string[];
};

export type Content = {
  events: TypEvent[];
  news: NewsItem[];
  /** ms since epoch; 0 for the bundled starter content */
  fetchedAt: number;
};

/**
 * Anything that can supply app content. Today that's the public website (see sources/website.ts).
 * Later, a Cloudflare Worker that reads the Webflow CMS API can be swapped in (sources/worker.ts)
 * without touching any screen.
 */
export interface ContentSource {
  name: string;
  loadContent(): Promise<Pick<Content, 'events' | 'news'>>;
  loadEvent(slug: string): Promise<EventDetail>;
  loadArticle(slug: string): Promise<ArticleDetail>;
}
