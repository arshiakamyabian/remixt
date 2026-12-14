import { createHmac } from "crypto";
import { SignJWT, jwtVerify } from "jose";
import type { FingerprintMatch, FingerprintOutcome } from "../sourceType";

// Audio fingerprinting: is an uploaded song a commercial release?
//
// The song itself never leaves the uploader's device (it's split in their
// browser). Only a short clip — 12 seconds, mono, low quality — is sent
// here, passed on to the fingerprint service (ACRCloud, or AudD), and
// thrown away; it's never stored. The answer comes back to the browser as
// a signed note, which it hands to /api/tracks with the stems, so a browser
// can't claim "no match" for a song that matched.
//
// Settings (environment variables, never in code):
//   FINGERPRINT_PROVIDER   "acrcloud" (default) or "audd"
//   FINGERPRINT_API_KEY    ACRCloud access key, or AudD api token
//   FINGERPRINT_API_SECRET ACRCloud access secret (not used by AudD)
//   FINGERPRINT_HOST       ACRCloud host, e.g. identify-eu-west-1.acrcloud.com
//
// It never fails open: without settings, or when the service fails, the
// outcome is "unavailable", and lib/sourceType.ts makes that "commercial"
// (private).

/** The longest clip accepted, in bytes (12 s of 11 kHz 16-bit mono WAV is ~265 KB). */
export const MAX_CLIP_BYTES = 1_500_000;

/** Seconds a provider gets to answer. */
const TIMEOUT_MS = 15_000;

/** A match below this score (0–100) is treated as no match. */
const MIN_SCORE = 70;

type Provider = (clip: Uint8Array, mime: string) => Promise<FingerprintOutcome>;

function env(name: string) {
  const value = process.env[name]?.trim();
  return value ? value : null;
}

/** Which provider is set up, or why none is. */
export function fingerprintSetup(): { provider: "acrcloud" | "audd" } | { missing: string } {
  const provider = (env("FINGERPRINT_PROVIDER") ?? "acrcloud").toLowerCase();
  if (provider === "audd") return env("FINGERPRINT_API_KEY") ? { provider } : { missing: "FINGERPRINT_API_KEY" };
  if (provider !== "acrcloud") return { missing: `FINGERPRINT_PROVIDER (unknown provider "${provider}")` };
  for (const name of ["FINGERPRINT_API_KEY", "FINGERPRINT_API_SECRET", "FINGERPRINT_HOST"]) {
    if (!env(name)) return { missing: name };
  }
  return { provider };
}

const acrcloud: Provider = async (clip, mime) => {
  const host = env("FINGERPRINT_HOST")!.replace(/^https?:\/\//, "").replace(/\/+$/, "");
  const accessKey = env("FINGERPRINT_API_KEY")!;
  const secret = env("FINGERPRINT_API_SECRET")!;
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const toSign = ["POST", "/v1/identify", accessKey, "audio", "1", timestamp].join("\n");
  const signature = createHmac("sha1", secret).update(toSign).digest("base64");
  const form = new FormData();
  form.set("sample", new Blob([clip as BlobPart], { type: mime }), "clip.wav");
  form.set("sample_bytes", String(clip.byteLength));
  form.set("access_key", accessKey);
  form.set("data_type", "audio");
  form.set("signature_version", "1");
  form.set("signature", signature);
  form.set("timestamp", timestamp);
  const res = await fetch(`https://${host}/v1/identify`, { method: "POST", body: form, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) return { result: "unavailable", reason: `ACRCloud answered ${res.status}` };
  const data = (await res.json().catch(() => null)) as AcrResponse | null;
  return parseAcrcloud(data);
};

type AcrResponse = {
  status?: { code?: number; msg?: string };
  metadata?: { music?: { title?: string; artists?: { name?: string }[]; label?: string; score?: number }[] };
};

/** ACRCloud's answer as an outcome: code 0 is a match, 1001 is "no result", anything else no answer. */
export function parseAcrcloud(data: AcrResponse | null): FingerprintOutcome {
  const code = data?.status?.code;
  if (code === 1001) return { result: "none" };
  if (code !== 0) return { result: "unavailable", reason: `ACRCloud: ${data?.status?.msg ?? "no answer"} (${code ?? "?"})` };
  const music = data?.metadata?.music?.[0];
  if (!music) return { result: "none" };
  const score = typeof music.score === "number" ? music.score : 100;
  if (score < MIN_SCORE) return { result: "none" };
  return {
    result: "match",
    match: {
      title: music.title ?? "Unknown title",
      artist: music.artists?.map((a) => a.name).filter(Boolean).join(", ") || "Unknown artist",
      label: music.label ?? null,
      score,
    },
  };
}

const audd: Provider = async (clip, mime) => {
  const form = new FormData();
  form.set("api_token", env("FINGERPRINT_API_KEY")!);
  form.set("file", new Blob([clip as BlobPart], { type: mime }), "clip.wav");
  const res = await fetch("https://api.audd.io/", { method: "POST", body: form, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) return { result: "unavailable", reason: `AudD answered ${res.status}` };
  return parseAudd(await res.json().catch(() => null));
};

type AuddResponse = { status?: string; error?: { error_message?: string }; result?: { title?: string; artist?: string; label?: string } | null };

/** AudD's answer as an outcome: a result is a match (AudD gives no score), null is no match. */
export function parseAudd(data: AuddResponse | null): FingerprintOutcome {
  if (data?.status !== "success") return { result: "unavailable", reason: `AudD: ${data?.error?.error_message ?? "no answer"}` };
  if (!data.result) return { result: "none" };
  return { result: "match", match: { title: data.result.title ?? "Unknown title", artist: data.result.artist ?? "Unknown artist", label: data.result.label ?? null, score: 100 } };
}

const PROVIDERS: Record<"acrcloud" | "audd", Provider> = { acrcloud, audd };

/**
 * Asks the fingerprint service about a clip. Never throws and never fails
 * open: no settings, a timeout or an error is "unavailable" (logged).
 */
export async function identifyClip(clip: Uint8Array, mime = "audio/wav", providers = PROVIDERS): Promise<FingerprintOutcome> {
  const setup = fingerprintSetup();
  if ("missing" in setup) {
    console.warn(`[fingerprint] not set up (${setup.missing} missing): the upload is treated as commercial and kept private`);
    return { result: "unavailable", reason: `${setup.missing} is not set` };
  }
  try {
    const outcome = await providers[setup.provider](clip, mime);
    if (outcome.result === "unavailable") console.warn(`[fingerprint] ${outcome.reason}: the upload is treated as commercial and kept private`);
    return outcome;
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    console.warn(`[fingerprint] ${setup.provider} failed (${reason}): the upload is treated as commercial and kept private`);
    return { result: "unavailable", reason };
  }
}

// --- The signed note -----------------------------------------------------------------------

function noteKey(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret && process.env.NODE_ENV === "production") throw new Error("SESSION_SECRET is not set");
  return new TextEncoder().encode(`fingerprint:${secret || "dev-only-insecure-secret-change-me"}`);
}

/** What a note vouches for: this person, this song (its file's SHA-256), this outcome. */
export type NoteSubject = { userId: string; songHash: string };

/** A signed note of the outcome for this person and song, good for an hour. */
export async function signOutcome(subject: NoteSubject, outcome: FingerprintOutcome): Promise<string> {
  return new SignJWT({ outcome, songHash: subject.songHash })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(subject.userId)
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(noteKey());
}

/**
 * The outcome a note vouches for, if it's genuine, unexpired and for this
 * person and song — else null (which lib/sourceType.ts treats as commercial).
 */
export async function readOutcome(note: string | null | undefined, subject: NoteSubject): Promise<FingerprintOutcome | null> {
  if (!note) return null;
  try {
    const { payload } = await jwtVerify(note, noteKey());
    if (payload.sub !== subject.userId || payload.songHash !== subject.songHash) return null;
    const outcome = payload.outcome as FingerprintOutcome | undefined;
    return outcome && (outcome.result === "match" || outcome.result === "none" || outcome.result === "unavailable") ? outcome : null;
  } catch {
    return null;
  }
}

export type { FingerprintMatch, FingerprintOutcome };
