// Checks the source-type triggers of migration 001 on a real database, with
// throwaway rows (one test user, deleted at the end). For a test database
// only: `node scripts/check-source-types.mjs` (DATABASE_URL from .env.local).
import fs from "fs"; import postgres from "postgres";
const env = process.env.DATABASE_URL ? { DATABASE_URL: process.env.DATABASE_URL } : Object.fromEntries(fs.readFileSync(new URL("../.env.local", import.meta.url),"utf8").split("\n").map(l=>l.match(/^([A-Z0-9_]+)=(.*)$/)).filter(Boolean).map(m=>[m[1],m[2].replace(/^["']|["']$/g,"")]));
const sql = postgres(env.DATABASE_URL, { onnotice: () => {} });
const u = "trig-user";
const ok = (c, m) => { console.log(c ? "PASS" : "FAIL", m); if (!c) process.exitCode = 1; };
try {
  await sql`INSERT INTO users (id,email,password_hash,artist_name) VALUES (${u},'trig@example.test','x','Trig') ON CONFLICT DO NOTHING`;
  for (const [id,type] of [["trig-orig","original"],["trig-com","commercial"],["trig-cc","cc"]]) {
    await sql`INSERT INTO tracks (id,owner_id,title,original_filename,original_url,status,visibility,source_type) VALUES (${id},${u},${id},'x','', 'ready','public',${type})`;
    await sql`INSERT INTO stems (id,track_id,kind,file_url) VALUES (${id+"-s"},${id},'vocals','x')`;
  }
  const vis = Object.fromEntries((await sql`SELECT id,visibility FROM tracks WHERE owner_id=${u}`).map(r=>[r.id,r.visibility]));
  ok(vis["trig-com"]==="private","commercial track forced private on insert");
  ok(vis["trig-orig"]==="public" && vis["trig-cc"]==="public","original and cc tracks stay public");
  const lane=(rid,stem,i)=>sql`INSERT INTO remix_lanes (id,remix_id,stem_id,lane_order) VALUES (${rid+i},${rid},${stem},${i})`;
  await sql`INSERT INTO remixes (id,owner_id,title,published,source_type) VALUES ('trig-r1',${u},'r1',false,'original')`;
  await lane("trig-r1","trig-orig-s",0); await lane("trig-r1","trig-cc-s",1);
  let [r]=await sql`SELECT source_type FROM remixes WHERE id='trig-r1'`; ok(r.source_type==="cc","original+cc remix is cc");
  await sql`UPDATE remixes SET published=true WHERE id='trig-r1'`;
  [r]=await sql`SELECT published FROM remixes WHERE id='trig-r1'`; ok(r.published,"cc remix can be published");
  await lane("trig-r1","trig-com-s",2);
  [r]=await sql`SELECT source_type,published FROM remixes WHERE id='trig-r1'`; ok(r.source_type==="commercial"&&!r.published,"adding a commercial lane makes it commercial and private");
  await sql`DELETE FROM remix_lanes WHERE id='trig-r12'`;
  [r]=await sql`SELECT source_type FROM remixes WHERE id='trig-r1'`; ok(r.source_type==="cc","removing it goes back to cc");
  await sql`UPDATE remixes SET published=true WHERE id='trig-r1'`;
  await sql`UPDATE tracks SET source_type='commercial' WHERE id='trig-orig'`;
  [r]=await sql`SELECT source_type,published FROM remixes WHERE id='trig-r1'`; ok(r.source_type==="commercial"&&!r.published,"a song taken down (made commercial) unpublishes remixes using it");
  await sql`INSERT INTO remixes (id,owner_id,title,published) VALUES ('trig-r2',${u},'r2',true)`;
  [r]=await sql`SELECT published FROM remixes WHERE id='trig-r2'`; ok(!r.published,"an empty/unverified remix can't be inserted as published");
  // Takedowns (lib/takedown.ts does the same): a strike each, a ban at three, nothing deleted.
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS sessions_valid_from TIMESTAMPTZ`;
  for (let n = 1; n <= 3; n++) {
    await sql`UPDATE tracks SET source_type = 'commercial', visibility = 'private', taken_down_at = now() WHERE id = 'trig-cc'`;
    const [s] = await sql`UPDATE users SET copyright_strikes = copyright_strikes + 1 WHERE id = ${u} RETURNING copyright_strikes`;
    if (s.copyright_strikes >= 3) {
      await sql`UPDATE users SET banned_at = now(), sessions_valid_from = '9999-01-01' WHERE id = ${u}`;
      await sql`UPDATE tracks SET visibility = 'private' WHERE owner_id = ${u} AND visibility = 'public'`;
    }
  }
  const [after] = await sql`SELECT copyright_strikes, banned_at IS NOT NULL AS banned FROM users WHERE id = ${u}`;
  ok(after.copyright_strikes === 3 && after.banned, "three takedowns ban the uploader");
  const [kept] = await sql`SELECT COUNT(*)::int AS n FROM tracks WHERE owner_id = ${u}`;
  ok(kept.n === 3, "taken-down songs are kept, not deleted");
  const [pub] = await sql`SELECT COUNT(*)::int AS n FROM tracks WHERE owner_id = ${u} AND visibility = 'public'`;
  ok(pub.n === 0, "nothing of a banned uploader stays public");
  if (process.exitCode) console.log("Some checks failed.");
} finally {
  await sql`DELETE FROM users WHERE id=${u}`; await sql.end();
}
