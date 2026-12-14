// Copyright takedowns and the repeat-infringer policy.
//
// Taking something down never deletes it: a song is marked commercial
// (claimed by its rights holder) and made private — which makes every
// remix using it private too (migration 001's triggers) — and a remix is
// unpublished. Its uploader gets a strike; at REPEAT_INFRINGER_STRIKES
// strikes they are banned: signed out everywhere, unable to sign in, and
// everything they made public is made private. An admin can lift a ban.

import type { TransactionSql } from "postgres";
import sql from "./db";
import { ensureEmailSchema } from "./emailTokens";
import { ensureSourceTypes } from "./sourceTypeStore";

/** Bans write sessions_valid_from (lib/emailTokens.ts) and the strike columns (migration 001). */
async function ensureColumns() {
  await ensureSourceTypes();
  await ensureEmailSchema();
}

import { isRepeatInfringer } from "./sourceType";
export { isRepeatInfringer, REPEAT_INFRINGER_STRIKES } from "./sourceType";

/** A ban's "sessions valid from": far in the future, so no session (old or new) is valid. */
const BANNED_SESSIONS_FROM = new Date("9999-01-01T00:00:00Z");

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
  await tx`UPDATE users SET banned_at = COALESCE(banned_at, now()), ban_reason = ${reason}, sessions_valid_from = ${BANNED_SESSIONS_FROM} WHERE id = ${userId}`;
  await tx`UPDATE remixes SET published = false, updated_at = now() WHERE owner_id = ${userId} AND published`;
  await tx`UPDATE tracks SET visibility = 'private' WHERE owner_id = ${userId} AND visibility = 'public'`;
}

/** Bans an account (an admin's decision): signed out, can't sign in, nothing of theirs public. */
export async function banUser(userId: string, reason: string): Promise<boolean> {
  await ensureColumns();
  return sql.begin(async (tx) => {
    const [found] = await tx`SELECT id FROM users WHERE id = ${userId}`;
    if (!found) return false;
    await banWith(tx, userId, reason.slice(0, 500) || "Banned by an admin");
    return true;
  });
}

/** Lifts a ban: they can sign in again (their things stay private until they publish them again). */
export async function unbanUser(userId: string): Promise<boolean> {
  await ensureColumns();
  const rows = await sql`UPDATE users SET banned_at = NULL, ban_reason = NULL, sessions_valid_from = now() WHERE id = ${userId} RETURNING id`;
  return rows.length > 0;
}

/** Whether an account is banned (for the sign-in form's message). */
export async function isBanned(userId: string): Promise<boolean> {
  await ensureColumns();
  const [row] = await sql<{ banned: boolean }[]>`SELECT banned_at IS NOT NULL AS banned FROM users WHERE id = ${userId}`;
  return !!row?.banned;
}
