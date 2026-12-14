import { randomUUID } from "crypto";
import { after, NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { uploadBlocked } from "@/lib/uploadBlocked";
import { CcImportError, importCcSong, sha256, signCcNote } from "@/lib/ccImport";
import { allow, TOO_MANY } from "@/lib/rateLimit";
import { putObject, storageProblem, sweepOld } from "@/lib/storage";

// A Creative Commons song from ccMixter (lib/ccImport.ts): its license is
// checked (CC BY or CC0 only), the file is parked like any link import
// (fetched by the browser from /api/import/<id>, then split there), and a
// signed note of its license comes back for the browser to hand in with
// the stems, so the song is saved as "cc" with its credit.

export const maxDuration = 120;

const bodySchema = z.object({ url: z.string().trim().min(1).max(2000) });

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  const blocked = await uploadBlocked(user.id);
  if (blocked) return blocked;
  const problem = storageProblem();
  if (problem) return NextResponse.json({ error: problem }, { status: 503 });
  if (!(await allow(`cc-import:${user.id}`, 30, 3600))) return NextResponse.json(TOO_MANY, { status: 429 });

  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Paste a ccMixter link first" }, { status: 400 });

  try {
    const { song, bytes } = await importCcSong(parsed.data.url, AbortSignal.timeout((maxDuration - 20) * 1000));
    const id = `${randomUUID()}.mp3`;
    await putObject(`imports/${user.id}/${id}`, Buffer.from(bytes));
    after(() => sweepOld("imports/", 60 * 60 * 1000).catch(() => {}));
    const note = await signCcNote(user.id, sha256(bytes), song);
    return NextResponse.json({ id, title: `${song.title} — ${song.artist}`, size: bytes.byteLength, cc: song, ccNote: note });
  } catch (err) {
    if (err instanceof CcImportError) return NextResponse.json({ error: err.message }, { status: 422 });
    console.error("cc import failed", err);
    return NextResponse.json({ error: "Couldn't import that song from ccMixter" }, { status: 502 });
  }
}
