import type { Guide } from "../guides";

export const eqBasicsForMashups: Guide = {
  slug: "eq-basics-for-mashups",
  name: "EQ basics for mashups",
  title: "EQ basics for mashups and remixes",
  description:
    "How to EQ a mashup so two songs fit: the frequency ranges that matter, high-pass filters, carving space for vocals, fixing mud and harshness, gain staging.",
  h1: "EQ basics for mashups",
  lead:
    "Two songs that were each mixed perfectly on their own will fight when you put them together: both were designed to fill the whole frequency range. EQ — equalisation, turning frequency ranges up or down — is how you make room so each part can be heard. This guide explains the frequency ranges that matter, the handful of EQ moves that fix most mashups, how to set levels before you start, and the mistakes that make things worse.",
  sections: [
    {
      heading: "The frequency map",
      paragraphs: [
        "Human hearing runs from about 20 Hz to 20 kHz. For mixing, it helps to think in six bands. Sub-bass, 20–60 Hz: felt more than heard; the low end of kicks and 808s. Bass, 60–250 Hz: the body of bass lines and kicks, the warmth of male voices. Low mids, 250–500 Hz: where 'mud' and 'boxiness' build up when many instruments overlap. Mids, 500 Hz–2 kHz: the core of most instruments and voices. Upper mids, 2–5 kHz: presence and intelligibility — consonants, guitar bite, snare crack; also where harshness lives. Highs, 5–20 kHz: air, cymbals, breath and sibilance.",
        "A vocal mostly lives from about 150 Hz to 8 kHz, with its intelligibility concentrated around 2–4 kHz. A beat covers everything. The job in a mashup is to keep the beat's lows and highs and to make a little room in the mids where the vocal needs to speak.",
      ],
    },
    {
      heading: "Set levels first",
      paragraphs: [
        "EQ problems are often level problems in disguise. Before touching an EQ, balance the parts with faders. Bring the vocal up until every word is clear at a quiet listening volume, then bring the beat up until it supports the vocal without covering it. Keep peaks on the master around −6 dBFS: separated stems come from loud masters, and EQ boosts on top of them clip easily.",
        "Only then reach for EQ, and prefer cuts to boosts. Cutting what's in the way usually sounds more natural than boosting what you want to hear, and it keeps your headroom.",
      ],
    },
    {
      heading: "Five moves that fix most mashups",
      paragraphs: ["Apply these in order and listen after each. Most mashups need only the first three."],
      steps: [
        { name: "High-pass the vocal", text: "Cut below 80–100 Hz for male vocals and 120–150 Hz for female vocals. It removes rumble and bass bleed from the separation without thinning the voice." },
        { name: "Keep one bass", text: "If both songs have bass, mute one, or high-pass one at 150–200 Hz so only the other owns the low end." },
        { name: "Carve the presence range", text: "On the beat's melody stem, cut 2–4 dB with a wide Q around 2–4 kHz while the vocal sings. The vocal suddenly sits in front." },
        { name: "Clean the low mids", text: "If the mix sounds muddy, cut 2–3 dB around 250–400 Hz on the beat or the vocal, whichever sounds boxier." },
        { name: "Tame harshness", text: "If the mix sounds harsh, find the offending frequency between 3 and 6 kHz with a narrow boost sweep, then cut it by 2–3 dB." },
      ],
    },
    {
      heading: "Reading Q and filter types",
      paragraphs: [
        "Q is how wide a band is. A low Q (0.5–1) affects a broad range and sounds gentle; use it for tonal shaping like carving room for a vocal. A high Q (5–10) affects a narrow range; use it to remove a specific resonance or a single bleeding note. A shelf raises or lowers everything above or below a point — useful for adding air above 10 kHz or taming boom below 100 Hz. A high-pass (low-cut) filter removes everything below a point, with a slope measured in dB per octave: 12 dB/oct is gentle, 24 dB/oct is steep.",
        "Use the gentlest tool that fixes the problem. Broad, small moves sound natural; narrow, deep cuts can make a part sound hollow if overused.",
      ],
    },
    {
      heading: "Matching two songs' tone",
      paragraphs: [
        "Songs from different eras and genres have different tonal balances. A 1970s soul vocal is warm and soft in the highs; a modern trap beat is bright and heavy in the sub. Put them together and the vocal can sound dull and distant. A gentle high shelf of +1 to +2 dB above 8 kHz on the vocal brings it into the same era as the beat. The reverse problem — a bright modern vocal over a warm vintage instrumental — calls for a gentle high cut on the vocal, or a touch of saturation on the beat.",
        "Reverb matters as much as EQ. If the vocal has a long reverb and the beat is dry, they sound like they're in different rooms. A short reverb on the beat's melody stem or a high-passed reverb on the vocal (cut below 300 Hz so it doesn't muddy the low end) helps them meet.",
      ],
    },
    {
      heading: "Using automation",
      paragraphs: [
        "A mashup's needs change by section. The carve in the beat at 2–4 kHz is only needed while the vocal sings; in instrumental sections, the beat can have its full presence back. Automate the EQ cut or the melody stem's level so it dips under the vocal and returns in the gaps. This is the difference between a mashup that sounds 'mixed' and one that sounds like two songs played at once.",
      ],
    },
    {
      heading: "Working with separated stems",
      paragraphs: [
        "Stems from a splitter behave a little differently from studio multitracks. Each carries faint traces of the others, and those traces often sit in predictable places: kick and bass in the bottom of the vocal stem, hi-hats in its top end between phrases, vocal reverb in the melody stem. That's why the vocal high-pass is the first move in every mashup: it removes the most common bleed in one step.",
        "Be gentler with boosts on stems than on clean recordings. A high-shelf boost on a separated vocal lifts any cymbal bleed with it, and a low boost on a separated bass can bring up kick drum that leaked in. When a stem needs more presence, try turning the competing stem down first. And when you're done, play all the stems together at your new settings and check that the whole still sounds like music rather than a set of separately polished parts.",
      ],
    },
    {
      heading: "Common mistakes",
      paragraphs: [
        "Boosting everything that sounds weak until the mix clips. EQing parts in solo, where a cut that sounds terrible alone may sound perfect in context. High-passing so aggressively that the vocal sounds thin and telephonic. Leaving two bass lines and trying to EQ them apart — muting one is almost always better. Ignoring the low mids, where mud accumulates fastest in a mashup. And judging the mix on one pair of speakers: check on headphones and a phone, where low-end and harshness problems show up differently.",
      ],
    },
  ],
  faq: [
    {
      q: "Should I EQ before or after matching tempo and key?",
      a: "After. Tempo and key changes affect how parts overlap; EQ decisions made before them may need redoing.",
    },
    {
      q: "Why does my vocal disappear in the chorus?",
      a: "The beat's chorus is usually denser in the 1–4 kHz range. Automate a cut on the beat's melody stem there, or raise the vocal by 1–2 dB for that section only.",
    },
    {
      q: "Do I need a special EQ plugin?",
      a: "No. Any EQ with a high-pass filter and a few bands covers most of this guide. The Studio's lanes have a high-pass filter, a low-pass filter and low, low-mid, mid and high bands; for narrow cuts at an exact frequency, use a parametric EQ in a DAW.",
    },
    {
      q: "How much should I cut or boost?",
      a: "Usually 1–4 dB. If a move needs more than 6 dB to work, the problem is probably level, arrangement or a clashing part, not EQ.",
    },
  ],
  tools: ["mashup-maker", "remix-maker", "acapella-extractor"],
  related: ["how-to-make-a-mashup", "remix-arrangement-structure", "how-to-match-keys"],
  minutes: 6,
  published: "2026-12-14",
  updated: "2026-12-14",
};
