import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { getSettings } from "@/lib/settings/server";
import { formatMoney } from "@/lib/monetize/policy";
import { SITE_NAME } from "@/lib/site";
import { CONTACT_EMAIL } from "@/lib/contact";
import { REPEAT_INFRINGER_STRIKES } from "@/lib/sourceType";

export const metadata = pageMetadata({
  title: "Terms and creator terms",
  description: `The rules for using ${SITE_NAME}, uploading music, and earning from ads on your remixes and songs.`,
  path: "/terms",
});

// The numbers come from Admin → Settings, so this page always says what the site really does.
export default async function TermsPage() {
  const s = await getSettings();
  const pct = (bp: number) => `${bp / 100}%`;
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 text-sm leading-relaxed sm:px-6 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-semibold [&_li]:mt-1 [&_p]:mt-3 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:ps-5">
      <h1 className="text-2xl font-bold">Terms and creator terms</h1>
      <p className="text-muted">Last changed 14 December 2026.</p>

      <h2>Using {SITE_NAME}</h2>
      <ul>
        <li>No spam, no fake plays or ad views, no attempts to break into accounts or the site.</li>
        <li>We may remove content or close accounts that break these rules or the law.</li>
      </ul>

      <h2>Music you upload: your promise to us</h2>
      <p>When you upload a song, a recording or a stem, you promise that:</p>
      <ul>
        <li>
          you wrote and recorded it yourself, or you own or control all the rights needed (in the composition and in the recording) to let{" "}
          {SITE_NAME} and its users remix and stream it; or it is published under a Creative Commons licence that allows this (CC BY or CC0);
        </li>
        <li>it doesn&apos;t break anyone else&apos;s rights, including copyright, performers&apos; rights, privacy and trademarks;</li>
        <li>anything you tell us about it (title, artist, licence, ownership) is true.</li>
      </ul>
      <p>
        Songs that a fingerprinting check matches to a commercial release, or that can&apos;t be checked, and remixes made from them, never show
        ads and earn no royalties. If you make them public, you are responsible for having the right to. You are responsible for anything you upload,
        and you agree to cover {SITE_NAME}&apos;s costs from claims caused by music you had no right to upload.
      </p>

      <h2>The licence you give</h2>
      <ul>
        <li>
          You keep the rights in everything you upload. You give {SITE_NAME} a worldwide, non-exclusive, royalty-free licence to store, copy,
          process (for example to split it into stems), stream, display and distribute it on the site, its radio, embeds and apps, and to show it
          in promotion of the site, for as long as it is on {SITE_NAME}.
        </li>
        <li>
          When you make a song or remix public, you also give every {SITE_NAME} user a non-exclusive licence to listen to it, and to use its stems
          in their own remixes on {SITE_NAME}, with credit to you. Remixes made under that licence stay on {SITE_NAME}; using them elsewhere needs
          your permission.
        </li>
        <li>
          Creative Commons songs are used under their own licence, and their artist, licence and source are credited wherever they play.
        </li>
        <li>
          You can delete your uploads at any time; the licence ends when they are removed, except for copies kept in backups for a limited time.
        </li>
      </ul>

      <h2>Copyright and repeat infringers</h2>
      <ul>
        <li>
          Rights holders can ask for music to be taken down through the{" "}
          <Link href="/takedown" className="text-brand-strong underline">
            Copyright &amp; Takedown
          </Link>{" "}
          page or by email to {CONTACT_EMAIL}. We remove the music named in a valid notice and tell the uploader.
        </li>
        <li>
          Every upload removed for infringement is a strike against the account. An account that reaches {REPEAT_INFRINGER_STRIKES} strikes is a
          repeat infringer: it can no longer upload or publish, its public remixes and songs are taken down, and earnings from infringing music are
          forfeited. We may do so sooner, or close the account, for a clear or deliberate infringement.
        </li>
        <li>If you believe your music was removed by mistake, write to us and we&apos;ll look at it again.</li>
      </ul>

      <h2>Earning from ads</h2>
      <p>
        Ads run only on public remixes of original or Creative Commons music. Royalties for a song are paid only when it is original music, to its
        uploader once their email is verified and they have confirmed they own it (or to an artist whose claim we have verified). Nobody earns
        royalties on Creative Commons or commercial music; that share goes to {SITE_NAME}.
      </p>
      <p>Money from ads on a remix&apos;s page is shared:</p>
      <ul>
        <li>The songs&apos; artists: {pct(s.shares.remix.artists)} (kept for an artist until they claim their song and we verify the claim).</li>
        <li>The remix&apos;s makers: {pct(s.shares.remix.remixers)} (its owner can share this with collaborators).</li>
        <li>
          {SITE_NAME}: {pct(s.shares.remix.platform)}, out of which each song&apos;s uploader gets {pct(s.shares.uploader)} and the member whose computer split it{" "}
          {pct(s.shares.miner)}.
        </li>
      </ul>
      <p>
        Ads from advertising networks are shared the same way once a month, after the network has paid us, in proportion to the views on each page.
        Clicking ads earns nobody anything; only real views count. Views from robots, from the people the ad would pay, and unusual numbers of views
        from one network address are not paid.
      </p>

      <h2>Getting paid</h2>
      <ul>
        <li>Earnings wait {s.payouts.holdDays} days before they can be withdrawn (to catch invalid traffic and refunds).</li>
        <li>You can withdraw from {formatMoney(s.payouts.minMicros)}. Payouts are sent by hand to the method you choose; you&apos;re told when it&apos;s sent.</li>
        <li>Money kept for an artist who never claims their song goes to {SITE_NAME} after {s.payouts.unclaimedYears} years.</li>
        <li>Earnings from fake views, false claims to songs, or music you had no right to use are forfeited.</li>
        <li>You are responsible for any tax on what you earn.</li>
        <li>
          We can change the shares and rules with notice on the site; changes apply to new views only — what you already earned stays as it was.
        </li>
      </ul>

      <h2>Remixt Plus</h2>
      <p>
        Plus is a subscription with no ads and extra features. It renews until you cancel; cancelling stops the next payment and Plus stays on until
        the end of the period you paid for.
      </p>

      <h2>No warranty</h2>
      <p>
        The site is provided as it is. We work to keep it running and your work safe, but keep your own copies of anything important. To the extent the
        law allows, we aren&apos;t liable for lost data or lost earnings.
      </p>

      <p>
        Questions: write to {CONTACT_EMAIL} or use the <a href="#feedback" className="text-brand-strong underline">Feedback box</a>. See also the{" "}
        <Link href="/privacy" className="text-brand-strong underline">privacy policy</Link>.
      </p>
    </article>
  );
}
