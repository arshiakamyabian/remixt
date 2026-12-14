import fs from "fs";
import path from "path";
import sql from "./db";
import { ensureSchema } from "./schema";
import { isSourceType, mostRestrictive, type SourceType } from "./sourceType";

// The source-type rules in the database (lib/sourceType.ts has them pure):
// migration 001 applied on first use — hosted databases don't get
// migrations run on deploy — and the questions routes ask before they
// publish anything.

let applied: Promise<void> | null = null;

/** Applies migrations/001_source_types.up.sql once per server instance (it's idempotent). */
export function ensureSourceTypes(): Promise<void> {
  applied ??= (async () => {
    await ensureSchema();
    const file = path.join(process.cwd(), "migrations", "001_source_types.up.sql");
    await sql.unsafe(fs.readFileSync(file, "utf8"));
  })().catch((err) => {
    applied = null;
    throw err;
  });
  return applied;
}

/** The source type a remix of these stems gets: the most restrictive of their songs'. */
export async function sourceTypeOfStems(stemIds: readonly string[]): Promise<SourceType> {
  if (!stemIds.length) return "unverified";
  await ensureSourceTypes();
  const rows = await sql<{ source_type: string }[]>`
    SELECT t.source_type FROM stems s JOIN tracks t ON t.id = s.track_id WHERE s.id IN ${sql([...new Set(stemIds)])}
  `;
  // A stem that's gone counts as unverified, never as permission.
  const types = rows.map((r) => (isSourceType(r.source_type) ? r.source_type : "unverified"));
  if (rows.length < new Set(stemIds).size) types.push("unverified");
  return mostRestrictive(types);
}

/** A remix's source type as it stands now. */
export async function remixSourceType(remixId: string): Promise<SourceType> {
  await ensureSourceTypes();
  const [row] = await sql<{ source_type: string }[]>`SELECT remixt_remix_source_type(${remixId}) AS source_type`;
  return isSourceType(row?.source_type) ? row.source_type : "unverified";
}

/** A track's source type, or null if it's gone. */
export async function trackSourceType(trackId: string): Promise<SourceType | null> {
  await ensureSourceTypes();
  const [row] = await sql<{ source_type: string }[]>`SELECT source_type FROM tracks WHERE id = ${trackId}`;
  if (!row) return null;
  return isSourceType(row.source_type) ? row.source_type : "unverified";
}

/** The source type of the song a stem comes from (a stem split again in the Studio inherits it). */
export async function stemSourceType(stemId: string): Promise<SourceType> {
  await ensureSourceTypes();
  const [row] = await sql<{ source_type: string }[]>`
    SELECT t.source_type FROM stems s JOIN tracks t ON t.id = s.track_id WHERE s.id = ${stemId}
  `;
  return isSourceType(row?.source_type) ? row.source_type : "unverified";
}

/** Creative Commons details shown wherever a song plays. */
export type CcCredit = { trackId: string; title: string; artist: string; license: string; licenseUrl: string; sourceUrl: string };

/** The Creative Commons songs a remix uses, with what their licenses ask to be shown. */
export async function ccCreditsOfRemix(remixId: string): Promise<CcCredit[]> {
  await ensureSourceTypes();
  return sql<CcCredit[]>`
    SELECT DISTINCT t.id AS "trackId", t.title, t.cc_artist AS artist, t.cc_license AS license,
           t.cc_license_url AS "licenseUrl", t.cc_source_url AS "sourceUrl"
    FROM remix_lanes rl JOIN stems s ON s.id = rl.stem_id JOIN tracks t ON t.id = s.track_id
    WHERE rl.remix_id = ${remixId} AND t.source_type = 'cc'
  `;
}

/** The Creative Commons details of one song, or null if it isn't one. */
export async function ccCreditOfTrack(trackId: string): Promise<CcCredit | null> {
  await ensureSourceTypes();
  const [row] = await sql<CcCredit[]>`
    SELECT id AS "trackId", title, cc_artist AS artist, cc_license AS license,
           cc_license_url AS "licenseUrl", cc_source_url AS "sourceUrl"
    FROM tracks WHERE id = ${trackId} AND source_type = 'cc'
  `;
  return row ?? null;
}
