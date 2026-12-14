import { getCurrentUser } from "@/lib/auth";
import TakedownForm from "@/components/TakedownForm";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/contact";
import { REPEAT_INFRINGER_STRIKES } from "@/lib/sourceType";

export const metadata = pageMetadata({
  title: "Copyright & takedown requests",
  description: "Own the rights to music on Remixt? Ask for it to be taken down, and read how Remixt handles copyright and repeat infringers.",
  path: "/takedown",
});

export default async function TakedownPage() {
  const user = await getCurrentUser();
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-2xl font-bold">Copyright &amp; takedown requests</h1>
      <p className="mt-2 text-sm text-muted">
        If your music is on Remixt without your permission, tell us which remix or song it is and we&apos;ll take it down — usually within 1
        business day. Use the form below, or
        email{" "}
        <a href={`mailto:${CONTACT_EMAIL}?subject=Copyright%20takedown`} className="text-brand-strong hover:underline">
          {CONTACT_EMAIL}
        </a>{" "}
        with a link to the page, the work you own, and how to reach you.
      </p>
      <TakedownForm signedInEmail={user?.email ?? null} />

      <h2 className="mt-10 text-lg font-semibold">How Remixt handles copyright</h2>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-muted">
        <li>
          Every uploaded song is checked against commercial releases by audio fingerprinting. A song that matches a release — or can&apos;t be
          checked — stays private to the person who uploaded it: they can remix it for themselves, but it is never public, never in a feed and
          never on a page with ads.
        </li>
        <li>
          Only original music (its uploader confirmed they own it or have the rights to let others remix and stream it) and Creative Commons
          music licensed CC BY or CC0 can be public. Creative Commons songs are credited with their artist, license and source on every page that
          plays them.
        </li>
        <li>
          A takedown unpublishes the song and every remix that uses it at once. Nothing is deleted straight away, so a mistaken claim can be
          undone.
        </li>
        <li>
          <strong className="text-foreground">Repeat infringers:</strong> each takedown is a strike against the account that uploaded it. After{" "}
          {REPEAT_INFRINGER_STRIKES} strikes the account is closed: it can no longer sign in, and nothing it made stays public.
        </li>
        <li>
          Think something was taken down by mistake? Email{" "}
          <a href={`mailto:${CONTACT_EMAIL}?subject=Takedown%20counter-notice`} className="text-brand-strong hover:underline">
            {CONTACT_EMAIL}
          </a>{" "}
          with the page and why you have the rights.
        </li>
      </ul>
    </div>
  );
}
