import Link from "next/link";
import AdsenseScript from "@/components/ads/AdsenseScript";
import { CONTACT_EMAIL } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";
import { getSettings } from "@/lib/settings/server";
import { SITE_CREATOR, SITE_NAME } from "@/lib/site";

export const metadata = pageMetadata({
  title: `About ${SITE_NAME} — who builds it and why`,
  description: `${SITE_NAME} is a free browser music studio built by ${SITE_CREATOR.name}: AI stem separation on your own device, remixing, and a royalty model that pays artists.`,
  path: "/about",
});

// The shares come from Admin → Settings, like the terms page, so this page
// always says what the site really pays.
export default async function AboutPage() {
  const s = await getSettings();
  const pct = (bp: number) => `${bp / 100}%`;
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 leading-relaxed sm:px-6 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:mt-1 [&_p]:mt-4 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:ps-5">
      <AdsenseScript />
      <h1 className="text-3xl font-bold tracking-tight">About {SITE_NAME}</h1>
      <p className="text-lg text-muted">
        {SITE_NAME} is a free music studio that runs in your web browser. You give it a song, it separates the voice from the music, and you can
        remix, mash up, practise over or DJ with the parts — without installing anything.
      </p>

      <h2>Who builds it</h2>
      <p>
        {SITE_NAME} is designed and built by{" "}
        <a href={SITE_CREATOR.url} rel="author" className="text-brand-strong underline">
          {SITE_CREATOR.name}
        </a>
        , a musician and developer. It started as a personal tool: making a quick mashup or an acapella used to mean a paid desktop program, an
        upload to a website that kept your files, or an afternoon of phase-cancellation tricks that never quite worked. Modern source-separation
        models made it possible to do the job properly on an ordinary laptop or phone, so the aim became a studio anyone can open in a tab.
      </p>

      <h2>Why it exists</h2>
      <p>
        Remixing is how a lot of people learn music. Pulling a vocal out of a song teaches you how it was sung; putting it over a different beat
        teaches you about tempo, key and arrangement faster than any book. Most tools that do this are either expensive, buried in a professional
        DAW, or quietly collect the music you upload. {SITE_NAME} tries to be the opposite: free to start, simple enough for a first remix, and
        honest about what happens to your files and to the artists whose music is used.
      </p>

      <h2>How the splitting works</h2>
      <p>
        The splitter uses Demucs, an open-source music source-separation model originally published by Meta AI research. {SITE_NAME} runs the Hybrid
        Transformer version (htdemucs) directly in your browser with ONNX Runtime, on your graphics card through WebGPU when it&apos;s available and
        on the processor when it isn&apos;t. The model listens to the whole mix and estimates four parts — vocals, drums, bass and everything
        else — which the Studio groups into a vocal stem and a beat stem you can mix and edit.
      </p>
      <p>
        Because the model runs on your own device, a song you split is not sent to our servers. Only if you choose to save or publish something are
        the separated stems uploaded. Separation is never perfect: reverb, backing vocals and instruments that share a vocal&apos;s frequencies can
        bleed between stems, and our <Link href="/guides" className="text-brand-strong underline">guides</Link> explain how to get the cleanest
        results.
      </p>

      <h2>How artists are paid</h2>
      <p>
        Remixes are built from other people&apos;s songs, so the people who made those songs should share in what remixes earn. When ads run on a
        public remix&apos;s page, the money is split: {pct(s.shares.remix.artists)} goes to the artists of the original songs,{" "}
        {pct(s.shares.remix.remixers)} to the remix&apos;s makers, and {pct(s.shares.remix.platform)} to {SITE_NAME}, which pays for hosting and
        development. Royalties are paid only on original music that its verified uploader owns; money owed to an artist who hasn&apos;t claimed their
        song yet is held for them. The full rules are in the <Link href="/terms" className="text-brand-strong underline">terms</Link>.
      </p>

      <h2>How copyright is handled</h2>
      <p>
        You can split any song for your own practice, but only music that may be shared is ever made public. Every upload is checked: a short clip
        is compared against a commercial music catalogue by an audio fingerprinting service. Songs that match a commercial release, or that can&apos;t
        be checked, stay private — playable and downloadable by their uploader only, never listed, broadcast on the radio or shown next to ads.
      </p>
      <p>
        Public remixes may use only two kinds of music: original songs whose uploader confirms they own the rights, and Creative Commons songs
        under CC BY or CC0, which are credited with their artist, licence and source on every page that plays them. Rights holders can ask for
        anything to be removed through the <Link href="/takedown" className="text-brand-strong underline">copyright &amp; takedown page</Link>; we
        act on valid notices quickly, and accounts that repeatedly upload music they have no right to use are closed.
      </p>

      <h2>Get in touch</h2>
      <p>
        Questions, bug reports and ideas are welcome. Write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-strong underline">
          {CONTACT_EMAIL}
        </a>{" "}
        or see the <Link href="/contact" className="text-brand-strong underline">contact page</Link>.
      </p>
    </article>
  );
}
