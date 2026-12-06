// Centralized Google AdSense configuration for DevPath.
// Once approved in Google AdSense, set ADSENSE_CLIENT (e.g. 'ca-pub-1234567890123456')
// and optional ad unit slot IDs below, then rebuild and deploy.
export const ADSENSE_CLIENT = 'ca-pub-5523564742730054';

export const AD_SLOTS = {
  lessonBottom: '',
  referenceBottom: '',
  homeMid: '',
} as const;

export type AdSlotKey = keyof typeof AD_SLOTS;
