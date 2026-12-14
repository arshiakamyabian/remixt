// Where a song's music comes from, and what that allows — the copyright
// rules, pure (the server enforces them, the pages explain them, the tests
// hold them).
//
// - "commercial": a released recording, found by audio fingerprinting.
// - "original": no release matched, and its uploader stated they own it
//   (or have the rights to let others remix and stream it).
// - "cc": imported from a Creative Commons source under CC BY or CC0.
// - "unverified": everything from before these checks existed, and
//   anything that couldn't be checked.
//
// Only "original" and "cc" music may be heard by the public. "commercial"
// and "unverified" songs, and every remix that uses one, stay private to
// their owner: playable and downloadable by them, never in a public list,
// feed or page with ads. When the check can't run (no fingerprint key, the
// service down, no proof sent), the answer is "commercial" — it never
// fails open.

export const SOURCE_TYPES = ["commercial", "unverified", "cc", "original"] as const;
export type SourceType = (typeof SOURCE_TYPES)[number];

export function isSourceType(value: unknown): value is SourceType {
  return typeof value === "string" && (SOURCE_TYPES as readonly string[]).includes(value);
}

/** Most restrictive first: a remix is as restricted as the most restricted song in it. */
const RANK: Record<SourceType, number> = { commercial: 3, unverified: 2, cc: 1, original: 0 };

/**
 * The source type of a remix made of songs of `types`. An empty remix (no
 * song known) is "unverified": nothing proves it may be public.
 */
export function mostRestrictive(types: readonly (SourceType | null | undefined)[]): SourceType {
  if (!types.length) return "unverified";
  let worst: SourceType = "original";
  for (const raw of types) {
    const t: SourceType = isSourceType(raw) ? raw : "unverified";
    if (RANK[t] > RANK[worst]) worst = t;
  }
  return worst;
}

/** Whether music of this type may be public (lists, feeds, radio, live, pages with ads). */
export function isPublishable(type: SourceType | null | undefined): boolean {
  return type === "original" || type === "cc";
}

/** A release the fingerprint service recognised. */
export type FingerprintMatch = { title: string; artist: string; label: string | null; score: number };

/**
 * What the fingerprint check said: a match, no match, or no answer at all
 * (no key set, the service failing, a check that never ran).
 */
export type FingerprintOutcome =
  | { result: "match"; match: FingerprintMatch }
  | { result: "none" }
  | { result: "unavailable"; reason: string };

/**
 * The source type of an uploaded song from its fingerprint check and the
 * uploader's rights statement. Only "no match" plus the statement makes it
 * "original"; anything else — a match, no answer, no statement — keeps it
 * "commercial", private.
 */
export function decideUploadSource(outcome: FingerprintOutcome | null, rightsAccepted: boolean): SourceType {
  if (!outcome || outcome.result !== "none") return "commercial";
  return rightsAccepted ? "original" : "commercial";
}

/** The visibility a new track gets: public only when its music may be, and its owner wants it public. */
export function trackVisibility(type: SourceType, wantsPrivate: boolean): "public" | "private" {
  return !wantsPrivate && isPublishable(type) ? "public" : "private";
}

/** Plain words for a source type, for owners and the admin. */
export const SOURCE_LABEL: Record<SourceType, string> = {
  commercial: "Commercial release — private to you",
  unverified: "Not verified yet — private to you",
  cc: "Creative Commons",
  original: "Original music",
};

/** Why a remix can't be published, for the person trying. */
export function notPublishableMessage(type: SourceType): string {
  return type === "commercial"
    ? "This remix uses a commercial release, so it stays private to you — you can still play and download it. Only remixes of original or Creative Commons music can be public."
    : "This remix uses a song that hasn't been verified yet, so it stays private to you. Only remixes of original or Creative Commons music can be public.";
}

/** Why a song can't be made public, for its uploader. */
export function songNotPublishableMessage(type: SourceType): string {
  return type === "commercial"
    ? "This song matched a commercial release, so it stays private to you. Only original or Creative Commons music can be public."
    : "This song hasn't been verified, so it stays private to you. Only original or Creative Commons music can be public.";
}

/** Copyright strikes that make a repeat infringer, whose account is closed (lib/takedown.ts). */
export const REPEAT_INFRINGER_STRIKES = 3;

/** Whether this many strikes closes the account. */
export function isRepeatInfringer(strikes: number): boolean {
  return strikes >= REPEAT_INFRINGER_STRIKES;
}

// --- Creative Commons ---------------------------------------------------------------------

export type CcLicense = { id: "CC BY" | "CC0"; version: string | null; url: string };

/**
 * The license behind a Creative Commons license URL — only CC BY (any
 * version) and CC0 are accepted. NonCommercial, NoDerivatives, ShareAlike
 * and the old Sampling licenses all come back null.
 */
export function acceptedCcLicense(licenseUrl: string | null | undefined): CcLicense | null {
  if (!licenseUrl) return null;
  let url: URL;
  try {
    url = new URL(licenseUrl.trim());
  } catch {
    return null;
  }
  if (!/(^|\.)creativecommons\.org$/i.test(url.hostname)) return null;
  const path = url.pathname.toLowerCase().replace(/\/+$/, "");
  const by = path.match(/^\/licenses\/by\/(\d+(?:\.\d+)?)(?:\/[a-z-]+)?$/);
  if (by) return { id: "CC BY", version: by[1], url: `https://creativecommons.org/licenses/by/${by[1]}/` };
  const zero = path.match(/^\/publicdomain\/zero\/(\d+(?:\.\d+)?)$/);
  if (zero) return { id: "CC0", version: zero[1], url: `https://creativecommons.org/publicdomain/zero/${zero[1]}/` };
  return null;
}

/** The attribution line shown wherever Creative Commons music plays. */
export function ccAttribution(c: { title: string; artist: string; license: string; sourceUrl: string }): string {
  return `“${c.title}” by ${c.artist}, licensed under ${c.license} — ${c.sourceUrl}`;
}
