// One-off: hides every public remix and song whose music isn't verified as
// original or Creative Commons, until it's re-verified. Nothing is deleted:
// each is marked hidden_for_review, and --undo makes those public again.
// Optional: commercial and unverified music may be public (it never shows
// ads or earns) — this is only for hiding it anyway.
//
//   node scripts/hide-unverified.mjs            # report what it would hide, change nothing
//   node scripts/hide-unverified.mjs --apply    # hide them
//   node scripts/hide-unverified.mjs --undo     # show them again
//
// Needs DATABASE_URL (or .env.local) and migration 001 applied
// (`node scripts/migrate.mjs 001_source_types up`, or any request to the app).
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import postgres from "postgres";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, "..", ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set (checked env and .env.local).");
  process.exit(1);
}

const mode = process.argv.includes("--undo") ? "undo" : process.argv.includes("--apply") ? "apply" : "report";
const sql = postgres(process.env.DATABASE_URL, { onnotice: () => {} });
const host = new URL(process.env.DATABASE_URL).hostname;

try {
  if (mode === "report") {
    const [r] = await sql`SELECT COUNT(*)::int AS n FROM remixes WHERE published AND source_type NOT IN ('original', 'cc')`;
    const [t] = await sql`SELECT COUNT(*)::int AS n FROM tracks WHERE visibility = 'public' AND source_type NOT IN ('original', 'cc')`;
    console.log(`On ${host}: ${r.n} public remixes and ${t.n} public songs would be hidden. Run with --apply to hide them.`);
  } else if (mode === "apply") {
    const result = await sql.begin(async (tx) => {
      const remixes = await tx`
        UPDATE remixes SET published = false, hidden_for_review = true, updated_at = now()
        WHERE published AND source_type NOT IN ('original', 'cc') RETURNING id`;
      const tracks = await tx`
        UPDATE tracks SET visibility = 'private', hidden_for_review = true
        WHERE visibility = 'public' AND source_type NOT IN ('original', 'cc') RETURNING id`;
      return { remixes: remixes.length, tracks: tracks.length };
    });
    console.log(`On ${host}: hid ${result.remixes} remixes and ${result.tracks} songs until they're re-verified. --undo shows them again.`);
  } else {
    const result = await sql.begin(async (tx) => {
      const remixes = await tx`UPDATE remixes SET published = true, hidden_for_review = false WHERE hidden_for_review RETURNING published`;
      const tracks = await tx`UPDATE tracks SET visibility = 'public', hidden_for_review = false WHERE hidden_for_review RETURNING visibility`;
      return {
        remixes: remixes.filter((r) => r.published).length,
        remixesStillPrivate: remixes.filter((r) => !r.published).length,
        tracks: tracks.filter((t) => t.visibility === "public").length,
        tracksStillPrivate: tracks.filter((t) => t.visibility !== "public").length,
      };
    });
    console.log(
      `On ${host}: ${result.remixes} remixes and ${result.tracks} songs public again; ` +
        `${result.remixesStillPrivate} remixes and ${result.tracksStillPrivate} songs stay private (not original or Creative Commons).`
    );
  }
} finally {
  await sql.end();
}
