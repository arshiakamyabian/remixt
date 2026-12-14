import Link from "next/link";
import AdsenseScript from "@/components/ads/AdsenseScript";
import { CONTACT_EMAIL, RESPONSE_TIME } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";
import { SITE_CREATOR, SITE_NAME } from "@/lib/site";

export const metadata = pageMetadata({
  title: `Contact ${SITE_NAME}`,
  description: `How to reach ${SITE_NAME}: email for questions, bug reports, partnerships, privacy requests and copyright notices, and how soon we answer.`,
  path: "/contact",
});

const TOPICS = [
  { subject: "Question", label: "A question about using the site" },
  { subject: "Bug report", label: "Something doesn't work" },
  { subject: "Privacy request", label: "A copy of your data, or deleting your account" },
  { subject: "Partnership", label: "Advertising, press or working together" },
];

export default function ContactPage() {
  const mail = (subject: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${SITE_NAME}: ${subject}`)}`;
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 leading-relaxed sm:px-6 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_p]:mt-4">
      <AdsenseScript />
      <h1 className="text-3xl font-bold tracking-tight">Contact {SITE_NAME}</h1>
      <p className="text-lg text-muted">
        {SITE_NAME} is run by {SITE_CREATOR.name}. Every message is read by a person, and we answer {RESPONSE_TIME}.
      </p>

      <h2>Email</h2>
      <p>
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-lg font-semibold text-brand-strong underline">
          {CONTACT_EMAIL}
        </a>
      </p>
      <p>Pick a topic to open an email with the subject filled in:</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {TOPICS.map((t) => (
          <li key={t.subject}>
            <a href={mail(t.subject)} className="block rounded-xl border border-border bg-surface px-4 py-3 hover:bg-surface-hover">
              <span className="block font-semibold">{t.subject}</span>
              <span className="block text-sm text-muted">{t.label}</span>
            </a>
          </li>
        ))}
      </ul>

      <h2>Copyright notices</h2>
      <p>
        If music on {SITE_NAME} infringes your rights, use the{" "}
        <Link href="/takedown" className="text-brand-strong underline">
          copyright &amp; takedown form
        </Link>{" "}
        — it reaches us fastest and tells us exactly what we need to act.
      </p>

      <h2>Signed in?</h2>
      <p>
        You can also use the <a href="#feedback" className="text-brand-strong underline">Feedback box</a> at the bottom of any page. It sends us
        the page you were on, which helps with bug reports.
      </p>
    </article>
  );
}
