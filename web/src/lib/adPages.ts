import { isPublishable, type SourceType } from "./sourceType";

// Where ads may appear — the AdSense script and every ad unit (a network's
// or Remixt's own). Pure: the pages ask it, the tests hold it.
//
// Ads go only on pages of the site's own writing — home, the tools, the
// guides, About, Contact — and on public remix and artist pages whose
// music is all original or Creative Commons. Never on private pages, the
// Studio, uploads, sign-in, earnings, or anything that plays commercial or
// unverified music.

/** Remixt's AdSense publisher id: used until Admin → Settings → Ad networks names one. */
export const ADSENSE_PUBLISHER = "ca-pub-9115988099392246";

/** The whole of /ads.txt, exactly: AdSense's line for Remixt's publisher id. */
export const ADS_TXT = "google.com, pub-9115988099392246, DIRECT, f08c47fec0942fa0\n";

/** Pages of the site's own content where ads may load. */
export function adsAllowedOnPath(path: string): boolean {
  const p = path.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  if (p === "/" || p === "/about" || p === "/contact") return true;
  // The tools and guides, in English and in Persian (/fa/tools…).
  return /^(\/fa)?\/(tools|guides)(\/[^/]+)?$/.test(p);
}

/** A remix page shows ads only when it's public and all its music may be. */
export function adsAllowedOnRemix(remix: { published: boolean; sourceType: SourceType | null | undefined }): boolean {
  return remix.published && isPublishable(remix.sourceType);
}

/**
 * An artist page shows ads only when it has something public to show, and
 * everything public on it is original or Creative Commons.
 */
export function adsAllowedOnArtist(publicTypes: readonly (SourceType | null | undefined)[]): boolean {
  return publicTypes.length > 0 && publicTypes.every((t) => isPublishable(t));
}
