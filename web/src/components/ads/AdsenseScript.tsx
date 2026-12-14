import { ADSENSE_PUBLISHER } from "@/lib/adPages";
import { getSettings } from "@/lib/settings/server";

// The AdSense script, in the page's own HTML (AdSense's site check looks for
// it there; NetworkSlot reuses this tag by its id). Rendered only by the
// pages ads may appear on (lib/adPages.ts) — never site-wide.
export default async function AdsenseScript() {
  const { network } = await getSettings().catch(() => ({ network: null }));
  const client = network && /^ca-pub-\d+$/.test(network.adsenseClient) ? network.adsenseClient : ADSENSE_PUBLISHER;
  return (
    <script
      id="adsbygoogle-js"
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      crossOrigin="anonymous"
    />
  );
}
