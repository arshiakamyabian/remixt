import type { Guide } from "../guides";

export const howToRemixLegally: Guide = {
  slug: "how-to-remix-legally",
  name: "How to remix legally",
  title: "How to remix a song legally",
  description:
    "How to remix without breaking copyright: who owns a song, what needs permission, Creative Commons licences, remix contests, and how Remixt handles it.",
  h1: "How to remix a song legally",
  lead:
    "Remixing is creative work, but it's built on someone else's creative work, and copyright law protects that. You don't need a lawyer to remix responsibly; you need to know who owns what, which uses need permission, and where to find music you're allowed to remix. This guide explains the basics in plain language. It's general information, not legal advice — for a specific release or contract, talk to a qualified lawyer in your country.",
  sections: [
    {
      heading: "Two copyrights in every song",
      paragraphs: [
        "Every recorded song carries two separate rights. The composition — melody, lyrics and harmony — belongs to the songwriters and is usually managed by a music publisher. The sound recording — the actual audio you hear — belongs to whoever made or paid for the recording, usually a record label. A remix that uses the original audio, such as a separated vocal, uses both. A cover or re-recording uses only the composition.",
        "That's why permission is often needed from two places. A label can license its recording, but the publisher must also agree to the use of the song. Independent artists who wrote, recorded and released their own music usually hold both rights themselves, which makes them much easier to ask.",
      ],
    },
    {
      heading: "What you can usually do without permission",
      paragraphs: [
        "Making a remix for your own private practice and listening is generally treated very differently from publishing it. Splitting a song to learn the bass line, building a mashup to hear how it sounds, or practising DJ transitions at home doesn't distribute anyone's work. This is why Remixt lets you split and remix any song privately.",
        "Exceptions such as fair use (in the US) or fair dealing (in the UK and elsewhere) exist, but they're narrow, decided case by case, and rarely cover publishing a full remix of a commercial song. Don't rely on them for a release.",
      ],
    },
    {
      heading: "What needs permission",
      paragraphs: [
        "Publishing, streaming, selling, or performing a remix publicly usually needs permission from the rights holders of the original. That includes uploading to streaming services, putting it in a video, playing it on a public radio stream, and selling it on a download store. Giving it away for free doesn't change this: distribution, not payment, is what matters.",
        "Sampling — taking a short piece of a recording — is also covered. Even a two-second sample of a recording can require clearance.",
      ],
    },
    {
      heading: "Legal routes to a public remix",
      paragraphs: [
        "Remix your own music, or music by collaborators who have agreed in writing. Use Creative Commons music under licences that allow adaptation and commercial use: CC BY (credit the artist) and CC0 (no conditions). Avoid NC (non-commercial) licences if the remix might earn anything, and ND (no derivatives) licences entirely — they forbid remixes. Enter official remix contests, where the artist or label releases stems and grants remix rights under stated terms. Or ask: many independent artists say yes to a polite, specific request.",
      ],
      steps: [
        { name: "Identify the owners", text: "Find the songwriters, publisher and label in the release credits or a performing rights database." },
        { name: "Choose your route", text: "Your own music, CC BY or CC0, an official contest, or a direct request for permission." },
        { name: "Get it in writing", text: "An email that names the song and the use is far better than a verbal yes." },
        { name: "Credit properly", text: "Name the original artist and song, and the licence if there is one, wherever the remix appears." },
      ],
    },
    {
      heading: "Understanding Creative Commons",
      paragraphs: [
        "Creative Commons licences are standard permissions that artists attach to their work. BY means you must credit the artist. SA (share-alike) means your remix must use the same licence. NC means no commercial use. ND means no derivatives — no remixes at all. CC0 waives rights entirely. A song under CC BY or CC BY-SA can be remixed and published; CC0 can be used freely.",
        "Read the licence on the specific track's page, not just the artist's profile: artists sometimes license different songs differently. Keep a note of the licence URL and the page you got the song from, in case anyone asks later.",
      ],
    },
    {
      heading: "How Remixt handles it",
      paragraphs: [
        "Every song uploaded to Remixt is checked against a commercial music catalogue using an audio fingerprint of a short clip. Songs that match a commercial release, or that can't be checked, are marked as such: their pages and the remixes made from them never show ads, earn no royalties and aren't offered to search engines, and sharing them is the uploader's responsibility. If there's no match, you confirm that you own the music or have the rights to let others remix and stream it, and the song is treated as original.",
        "Creative Commons songs can be imported from ccMixter with their licence checked: only CC BY and CC0 are accepted, and the artist, licence and source are credited on every page that plays them. A remix takes the most restrictive status of the songs it uses, so one commercial song means the whole remix earns nothing. Rights holders can send a takedown request, and accounts that repeatedly upload music they have no right to use lose the ability to upload and publish.",
      ],
    },
    {
      heading: "Asking an artist for permission",
      paragraphs: [
        "A good request is short, specific and easy to say yes to. Introduce yourself and link to one or two examples of your work. Name the song, and say exactly what you want to do: 'a house remix using the vocal, released free on Remixt and SoundCloud, credited to you as the original artist'. Say whether you'll earn anything from it and offer a split if you will. Ask whether they hold both the recording and the songwriting rights, or who to contact if not.",
        "Independent artists often reply within days; labels and publishers take longer and may not answer small requests at all. Silence is not permission. Keep the written answer with your project files, and if the artist attaches conditions — a credit format, no monetisation, a preview before release — follow them exactly.",
      ],
    },
    {
      heading: "Common mistakes",
      paragraphs: [
        "Believing that crediting the artist makes a remix legal — credit is courtesy, not permission. Thinking a short sample is automatically fine. Assuming a free, non-monetised upload is exempt. Using an NC-licensed song in a remix that earns from ads. Treating a separated stem as new material because an AI made it. And publishing first, asking later: a takedown can remove the remix, and repeated takedowns can close the account.",
      ],
    },
  ],
  faq: [
    {
      q: "Is it legal to make a remix if I don't upload it?",
      a: "Making a remix for private use is generally treated very differently from distributing it. The legal risk comes mainly from publishing, streaming, selling or performing it publicly.",
    },
    {
      q: "Can I remix a song if I give credit?",
      a: "Credit alone doesn't grant permission. You need the rights holders' agreement, or a licence such as CC BY that allows remixing with credit.",
    },
    {
      q: "What happens if I publish a remix without permission?",
      a: "The rights holder can have it taken down, and platforms record a strike against the account. Repeated strikes usually lead to the account being closed, and rights holders can also take legal action.",
    },
    {
      q: "Is a mashup treated differently from a remix?",
      a: "No. A mashup uses the recordings of two or more songs, so it needs permission for each of them. It's twice the clearance, not less.",
    },
    {
      q: "Can I use a CC BY-SA song in a remix I publish?",
      a: "The licence allows it if you credit the artist and release your remix under the same licence. Remixt's Creative Commons import currently accepts only CC BY and CC0, so share-alike songs can't be imported as Creative Commons songs here.",
    },
  ],
  tools: ["remix-maker", "stem-splitter", "mashup-maker"],
  related: ["how-to-make-a-remix", "remix-arrangement-structure", "how-to-make-a-mashup"],
  minutes: 6,
  published: "2026-12-14",
  updated: "2026-12-14",
};
