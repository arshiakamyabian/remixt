// Copyright takedowns and the repeat-infringer policy.
//
// Taking something down never deletes it: a song is marked commercial
// (claimed by its rights holder) and made private — which makes every
// remix using it is unpublished too — and a remix is unpublished. Its
// uploader gets a strike; at REPEAT_INFRINGER_STRIKES strikes they are
// banned from uploading and publishing: they can still sign in and use
// their library, but everything they made public is made private and they
// can't upload or publish again (lib/uploadBlocked.ts). An admin can lift it.

import type { TransactionSql } from "postgres";
import sql from "./db";
import { ensureSourceTypes } from "./sourceTypeStore";

/** The strike and ban columns (migration 001). */
async function ensureColumns() {
  await ensureSourceTypes();
}

import { isRepeatInfringer } from "./sourceType";
export { isRepeatInfringer, REPEAT_INFRINGER_STRIKES } from "./sourceType";

export type TakedownResult = { kind: "track" | "remix"; ownerId: string; strikes: number; banned: boolean } | null;

/** Takes a song or remix down after a copyright claim, and strikes its owner. Null if neither exists. */
export async function takeDown(targetId: string, reportId: string | null): Promise<TakedownResult> {
  await ensureColumns();
  return sql.begin(async (tx) => {
    let kind: "track" | "remix";
    let ownerId: string;
    const [track] = await tx<{ owner_id: string }[]>`
      UPDATE tracks SET source_type = 'commercial', visibility = 'private', taken_down_at = now(), taken_down_report = ${reportId}
      WHERE id = ${targetId} RETURNING owner_id`;
    if (track) {
      kind = "track";
      ownerId = track.owner_id;
      // Every remix that uses the song comes down with it.
      await tx`
        UPDATE remixes SET published = false, updated_at = now()
        WHERE published AND id IN (SELECT rl.remix_id FROM remix_lanes rl JOIN stems s ON s.id = rl.stem_id WHERE s.track_id = ${targetId})`;
    } else {
      const [remix] = await tx<{ owner_id: string }[]>`
        UPDATE remixes SET published = false, updated_at = now() WHERE id = ${targetId} RETURNING owner_id`;
      if (!remix) return null;
      kind = "remix";
      ownerId = remix.owner_id;
    }
    const [user] = await tx<{ copyright_strikes: number }[]>`
      UPDATE users SET copyright_strikes = copyright_strikes + 1 WHERE id = ${ownerId} RETURNING copyright_strikes`;
    const strikes = user?.copyright_strikes ?? 0;
    const banned = isRepeatInfringer(strikes);
    if (banned) await banWith(tx, ownerId, `Repeat copyright infringement (${strikes} takedowns)`);
    return { kind, ownerId, strikes, banned };
  });
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- postgres's own type for a transaction
type Tx = TransactionSql<{}>;

async function banWith(tx: Tx, userId: string, reason: string) {
  await tx`UPDATE users SET banned_at = COALESCE(banned_at, now()), ban_reason = ${reason} WHERE id = ${userId}`;
  await tx`UPDATE remixes SET published = false, updated_at = now() WHERE owner_id = ${userId} AND published`;
  await tx`UPDATE tracks SET visibility = 'private' WHERE owner_id = ${userId} AND visibility = 'public'`;
}

/** Bans an account from uploading and publishing (an admin's decision); nothing of theirs stays public. */
export async function banUser(userId: string, reason: string): Promise<boolean> {
  await ensureColumns();
  return sql.begin(async (tx) => {
    const [found] = await tx`SELECT id FROM users WHERE id = ${userId}`;
    if (!found) return false;
    await banWith(tx, userId, reason.slice(0, 500) || "Banned by an admin");
    return true;
  });
}

/** Lifts a ban: they can upload and publish again (their things stay private until they publish them again). */
export async function unbanUser(userId: string): Promise<boolean> {
  await ensureColumns();
  const rows = await sql`UPDATE users SET banned_at = NULL, ban_reason = NULL WHERE id = ${userId} RETURNING id`;
  return rows.length > 0;
}

/** Whether an account is banned from uploading and publishing. */
export async function isBanned(userId: string): Promise<boolean> {
  await ensureColumns();
  const [row] = await sql<{ banned: boolean }[]>`SELECT banned_at IS NOT NULL AS banned FROM users WHERE id = ${userId}`;
  return !!row?.banned;
}
