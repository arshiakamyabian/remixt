// What search engines may index (pure: next.config.ts, robots.ts,
// sitemap.ts and the tests all read it).
//
// Private and account pages are kept out (a noindex header, and disallowed
// in robots.txt); the sitemap lists only the site's own content pages and
// public original or Creative Commons remix and artist pages with real
// content. The Persian pages (/fa/…) are only partly translated, so they
// are kept out too until they're whole.

/** Pages that are never indexed (and every page under them). */
export const NOINDEX_ROOTS = ["/login", "/signup", "/studio", "/library", "/upload", "/earnings", "/plus", "/dj/crate", "/fa"] as const;

/** Disallowed in robots.txt: the private pages, the API, admin and the bare embed player. */
export const ROBOTS_DISALLOW = [
  "/api/",
  "/admin",
  "/notifications",
  "/approvals",
  "/login",
  "/signup",
  "/studio",
  "/library",
  "/upload",
  "/earnings",
  "/plus",
  "/dj/crate",
  "/verify-email",
  "/forgot-password",
  "/reset-password",
  "/storage",
  "/invite",
  "/embed/",
  "/r/",
] as const;

/** next.config header rule sources for every noindex page: each root, and everything under it. */
export function noindexHeaderSources(): string[] {
  return NOINDEX_ROOTS.flatMap((root) => [root, `${root}/:rest*`]);
}

/** Whether a path is never indexed. */
export function isNoindexPath(path: string): boolean {
  const p = path.split(/[?#]/)[0];
  return NOINDEX_ROOTS.some((root) => p === root || p.startsWith(`${root}/`));
}

/** The fixed pages the sitemap lists (remix and artist pages are added from the database). */
export const SITEMAP_PAGES = ["/", "/about", "/contact", "/tools", "/guides", "/privacy", "/terms", "/takedown"] as const;

/** Whether a path may be in the sitemap. */
export function sitemapAllows(path: string): boolean {
  if (isNoindexPath(path)) return false;
  if ((SITEMAP_PAGES as readonly string[]).includes(path)) return true;
  return /^\/(tools|guides|remixes|artist)\/[^/]+$/.test(path);
}
