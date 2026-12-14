import { createHash } from "crypto";
import { SignJWT, jwtVerify } from "jose";
import { acceptedCcLicense } from "./sourceType";

// Creative Commons songs from ccMixter, by the song's page link
// (https://ccmixter.org/files/<artist>/<id>). Only CC BY and CC0 are
// accepted — NonCommercial, NoDerivatives, ShareAlike and Sampling+ songs
// are refused — and the license, the artist and the page are kept with the
// song, so every page that plays it can credit it.
//
// The song is split in the browser like any upload: this fetches the file,
// and signs a note of its license bound to the file's SHA-256, which the
// browser hands back with the stems (lib/trackUpload.ts). Free Music
// Archive has had no public API since 2019, so it isn't offered.

/** The biggest file fetched (an MP3 of a long track is well under this). */
const MAX_BYTES = 60 * 1024 * 1024;

export class CcImportError extends Error {}

export type CcSong = {
  title: string;
  artist: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

/** The ccMixter upload id in a song page link, or null if it isn't one. */
export function ccMixterId(link: string): string | null {
  let url: URL;
  try {
    url = new URL(link.trim());
  } catch {
    return null;
  }
  if (!/^(www\.)?ccmixter\.org$/i.test(url.hostname)) return null;
  const m = url.pathname.match(/^\/files\/[^/]+\/(\d{1,9})\/?$/);
  return m ? m[1] : null;
}

type CcMixterUpload = {
  upload_name?: string;
  user_name?: string;
  user_real_name?: string;
  license_url?: string;
  file_page_url?: string;
  files?: { download_url?: string; file_format_info?: Record<string, string>; file_rawsize?: number }[];
};

/** What ccMixter says about an upload, checked: the song's details, and the MP3 to fetch. */
export function readCcMixter(upload: CcMixterUpload | undefined): { song: CcSong; fileUrl: string } {
  if (!upload) throw new CcImportError("ccMixter has no song at that link");
  const license = acceptedCcLicense(upload.license_url);
  if (!license) {
    throw new CcImportError(
      "That song's license doesn't allow it here: only CC BY and CC0 songs can be imported (not NonCommercial, NoDerivatives, ShareAlike or Sampling+)."
    );
  }
  const mp3 = upload.files?.find((f) => /mp3/i.test(f.file_format_info?.["format-name"] ?? "") && f.download_url);
  if (!mp3?.download_url) throw new CcImportError("That ccMixter page has no MP3 to import");
  if ((mp3.file_rawsize ?? 0) > MAX_BYTES) throw new CcImportError("That song's file is too big to import");
  const artist = (upload.user_real_name || upload.user_name || "").trim();
  if (!artist) throw new CcImportError("ccMixter doesn't name that song's artist, so it can't be credited");
  return {
    song: {
      title: (upload.upload_name ?? "Untitled").trim().slice(0, 200) || "Untitled",
      artist: artist.slice(0, 200),
      license: license.version ? `${license.id} ${license.version}` : license.id,
      licenseUrl: license.url,
      sourceUrl: upload.file_page_url ?? "",
    },
    fileUrl: mp3.download_url,
  };
}

/** Fetches a ccMixter song by its page link: its details, and the file's bytes. */
export async function importCcSong(link: string, signal?: AbortSignal): Promise<{ song: CcSong; bytes: Uint8Array }> {
  const id = ccMixterId(link);
  if (!id) throw new CcImportError("Paste a ccMixter song page link, like https://ccmixter.org/files/artist/12345");
  const res = await fetch(`https://ccmixter.org/api/query?f=json&ids=${id}`, { signal });
  if (!res.ok) throw new Error(`ccMixter answered ${res.status}`);
  const list = (await res.json()) as CcMixterUpload[];
  const { song, fileUrl } = readCcMixter(list[0]);
  const file = new URL(fileUrl);
  if (!/(^|\.)ccmixter\.org$/i.test(file.hostname)) throw new CcImportError("That song's file isn't on ccMixter");
  const audio = await fetch(file, { signal });
  if (!audio.ok) throw new Error(`ccMixter's file answered ${audio.status}`);
  const bytes = new Uint8Array(await audio.arrayBuffer());
  if (bytes.byteLength > MAX_BYTES) throw new CcImportError("That song's file is too big to import");
  return { song: { ...song, sourceUrl: song.sourceUrl || link.trim() }, bytes };
}

export function sha256(bytes: Uint8Array): string {
  return createHash("sha256").update(bytes).digest("hex");
}

// --- The signed note -----------------------------------------------------------------------

function noteKey(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret && process.env.NODE_ENV === "production") throw new Error("SESSION_SECRET is not set");
  return new TextEncoder().encode(`cc-import:${secret || "dev-only-insecure-secret-change-me"}`);
}

/** A note that this person fetched this file (by SHA-256) from Creative Commons under `song`'s license. */
export function signCcNote(userId: string, songHash: string, song: CcSong): Promise<string> {
  return new SignJWT({ song, songHash }).setProtectedHeader({ alg: "HS256" }).setSubject(userId).setIssuedAt().setExpirationTime("6h").sign(noteKey());
}

/** The Creative Commons details a note vouches for, if it's genuine and for this person and file. */
export async function readCcNote(note: string | null | undefined, userId: string, songHash: string | null | undefined): Promise<CcSong | null> {
  if (!note || !songHash) return null;
  try {
    const { payload } = await jwtVerify(note, noteKey());
    if (payload.sub !== userId || payload.songHash !== songHash) return null;
    const song = payload.song as CcSong | undefined;
    return song && acceptedCcLicense(song.licenseUrl) ? song : null;
  } catch {
    return null;
  }
}
