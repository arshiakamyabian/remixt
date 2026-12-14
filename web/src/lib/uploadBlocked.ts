import { NextResponse } from "next/server";
import { isBanned } from "./takedown";

/** What a repeat copyright infringer sees when they try to upload or publish (lib/takedown.ts). */
export const UPLOAD_BLOCKED_MESSAGE =
  "Uploading and publishing are turned off for this account after repeated copyright takedowns. You can still sign in and use your library. Write to us via the contact page if you think that's a mistake.";

/** A 403 for an account that can't upload or publish any more, or null when it can. */
export async function uploadBlocked(userId: string): Promise<NextResponse | null> {
  if (!(await isBanned(userId))) return null;
  return NextResponse.json({ error: UPLOAD_BLOCKED_MESSAGE, uploadBlocked: true }, { status: 403 });
}
