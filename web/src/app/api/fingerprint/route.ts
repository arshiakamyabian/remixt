import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { MAX_CLIP_BYTES, identifyClip, signOutcome } from "@/lib/fingerprint";
import { allow, TOO_MANY } from "@/lib/rateLimit";

// Is this song a commercial release? The uploader's browser sends a short
// clip of it (12 s, mono, low quality — the song itself stays on their
// device), this asks the fingerprint service (lib/fingerprint) and answers
// with a signed note the browser hands to /api/tracks. The clip is never
// stored or logged.

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  const songHash = req.headers.get("x-song-hash") ?? "";
  if (!/^[0-9a-f]{64}$/.test(songHash)) return NextResponse.json({ error: "Missing the song's hash" }, { status: 400 });
  if (!(await allow(`fingerprint:${user.id}`, 60, 3600))) return NextResponse.json(TOO_MANY, { status: 429 });

  const clip = new Uint8Array(await req.arrayBuffer().catch(() => new ArrayBuffer(0)));
  if (clip.byteLength < 1000 || clip.byteLength > MAX_CLIP_BYTES) return NextResponse.json({ error: "Bad clip" }, { status: 400 });

  const outcome = await identifyClip(clip, req.headers.get("content-type") ?? "audio/wav");
  const note = await signOutcome({ userId: user.id, songHash }, outcome);
  return NextResponse.json({
    note,
    result: outcome.result,
    // Shown to the uploader: what it matched, or that it couldn't check (so it stays private).
    match: outcome.result === "match" ? outcome.match : null,
  });
}
