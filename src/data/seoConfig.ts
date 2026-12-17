/**
 * Central production domain configuration for canonical tags, sitemaps, and robots.txt.
 * Uses VITE_SITE_URL (or runtime HTTPS origin when served over HTTPS) with the active
 * deployed AI Studio Cloud Run URL as the default. Replace VITE_SITE_URL / SITE_URL when
 * binding a custom domain before public launch.
 */
export const DEFAULT_DEPLOYED_SITE_URL =
  'https://ais-pre-hdihwgfmlgfxdubcphozmi-679314168931.asia-southeast1.run.app';

export function normalizeBaseUrl(rawUrl: string): string {
  return rawUrl.trim().replace(/\/+$/, '');
}

export function getCanonicalOrigin(): string {
  const configured =
    (typeof import.meta !== 'undefined' &&
      (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_SITE_URL) ||
    '';

  if (configured && /^https:\/\//i.test(configured)) {
    return normalizeBaseUrl(configured);
  }

  if (typeof window !== 'undefined' && window.location.protocol === 'https:') {
    return normalizeBaseUrl(window.location.origin);
  }

  return DEFAULT_DEPLOYED_SITE_URL;
}
