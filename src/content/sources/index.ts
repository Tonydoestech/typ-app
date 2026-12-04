import type { ContentSource } from '../types';
import { websiteSource } from './website';
import { workerSource } from './worker';

const workerUrl = process.env.EXPO_PUBLIC_CONTENT_API_URL;

/** Where the app gets its events and news. */
export const source: ContentSource = workerUrl ? workerSource(workerUrl) : websiteSource;
