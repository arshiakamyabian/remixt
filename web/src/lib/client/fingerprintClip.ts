// The clip sent to check whether a song is a commercial release (see
// app/api/fingerprint and lib/fingerprint): 12 seconds from a third of the
// way in, mono, at a quarter of the sample rate, as a small WAV. Enough for
// a fingerprint, far too little to be the song — the song itself never
// leaves the device.

export const CLIP_SECONDS = 12;

/** A WAV clip of the decoded song (`rate` Hz), ready to send. */
export function makeClip(left: Float32Array, right: Float32Array, rate: number): Blob {
  const step = 4;
  const outRate = Math.round(rate / step);
  const length = Math.min(left.length, Math.round(CLIP_SECONDS * rate));
  const start = Math.max(0, Math.min(Math.round(left.length / 3), left.length - length));
  const frames = Math.floor(length / step);
  const pcm = new Int16Array(frames);
  for (let i = 0; i < frames; i++) {
    // The average of each `step` samples, both channels: a crude low-pass before dropping samples.
    let sum = 0;
    for (let k = 0; k < step; k++) {
      const at = start + i * step + k;
      sum += (left[at] + right[at]) / 2;
    }
    const v = Math.max(-1, Math.min(1, sum / step));
    pcm[i] = v < 0 ? v * 0x8000 : v * 0x7fff;
  }
  return new Blob([wavHeader(frames, outRate), pcm.buffer], { type: "audio/wav" });
}

function wavHeader(frames: number, rate: number): ArrayBuffer {
  const header = new ArrayBuffer(44);
  const v = new DataView(header);
  const text = (at: number, s: string) => [...s].forEach((c, i) => v.setUint8(at + i, c.charCodeAt(0)));
  text(0, "RIFF");
  v.setUint32(4, 36 + frames * 2, true);
  text(8, "WAVE");
  text(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true); // PCM
  v.setUint16(22, 1, true); // mono
  v.setUint32(24, rate, true);
  v.setUint32(28, rate * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  text(36, "data");
  v.setUint32(40, frames * 2, true);
  return header;
}

/** What the fingerprint check said, for the upload to carry and to show its uploader. */
export type FingerprintAnswer = { note: string | null; result: "match" | "none" | "unavailable"; match: { title: string; artist: string } | null };

/**
 * Asks the server about the clip. Never throws: no answer is "unavailable",
 * and the song is then kept private, as a commercial one would be.
 */
export async function checkClip(clip: Blob, songHash: string | null, signal?: AbortSignal): Promise<FingerprintAnswer> {
  if (!songHash) return { note: null, result: "unavailable", match: null };
  try {
    const res = await fetch("/api/fingerprint", { method: "POST", headers: { "Content-Type": "audio/wav", "x-song-hash": songHash }, body: clip, signal });
    if (!res.ok) return { note: null, result: "unavailable", match: null };
    return (await res.json()) as FingerprintAnswer;
  } catch {
    signal?.throwIfAborted();
    return { note: null, result: "unavailable", match: null };
  }
}
