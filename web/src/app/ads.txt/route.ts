import { ADS_TXT } from "@/lib/adPages";

// /ads.txt (IAB): which ad networks may sell this site's ad spots. Exactly
// AdSense's line for Remixt's publisher id (lib/adPages.ts) — AdSense holds
// or cuts payment without it, and nothing else is sold here.
export function GET() {
  return new Response(ADS_TXT, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=600" },
  });
}
