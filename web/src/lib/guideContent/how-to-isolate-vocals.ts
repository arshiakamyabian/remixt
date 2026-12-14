import type { Guide } from "../guides";

export const howToIsolateVocals: Guide = {
  slug: "how-to-isolate-vocals",
  name: "How to isolate vocals",
  title: "How to isolate vocals from any song",
  description:
    "How to isolate the vocals from a song with AI stem separation: the best source files, settings, clean-up EQ and the mistakes that leave bleed behind.",
  h1: "How to isolate vocals from a song",
  lead:
    "Isolating a vocal means removing everything else in a mixed song — drums, bass, guitars, synths — and keeping only the voice. Modern AI separation does this far better than the old trick of cancelling the centre of the stereo image. This guide explains how the process works, how to get the cleanest result, how to clean up what the model leaves behind, and where the limits are.",
  sections: [
    {
      heading: "Why the old methods fail",
      paragraphs: [
        "Before neural networks, vocal isolation relied on phase cancellation. Most vocals are mixed in the centre, so subtracting the left channel from the right removes them — along with the kick, snare and bass, which are also in the centre. Inverting that to keep only the centre gives you a vocal smeared with drums and bass. EQ-based isolation, boosting 300 Hz–3 kHz, is even rougher: it keeps every instrument in that range.",
        "AI separation models like Demucs learn what a voice sounds like from thousands of songs with known stems. Given a new mix, they estimate the voice directly, so a centred kick drum doesn't come along for the ride and a vocal panned slightly left isn't lost.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "The whole process takes a few minutes on a modern laptop, most of which is the model doing its work in your browser. The first run downloads the model once; after that it's cached.",
      ],
      steps: [
        { name: "Choose the best source", text: "Use a WAV, FLAC or 320 kbps MP3 of the studio version. Avoid YouTube rips, phone recordings and anything below 192 kbps." },
        { name: "Split the song", text: "Drop it on the acapella extractor. The splitter separates vocals, drums, bass and melody on your device." },
        { name: "Solo the vocal lane", text: "Open the result in the Studio and solo Vocals. Listen through the whole song, not just the first chorus: bleed is often worst in the loudest sections." },
        { name: "Clean it up", text: "Apply a high-pass filter and, if needed, a gentle gate (see below). Then use Export lane to save the vocal as a WAV." },
      ],
    },
    {
      heading: "Cleaning up the result",
      paragraphs: [
        "Even good separations leave a little behind. Three moves fix most of it. First, a high-pass filter at 80–100 Hz on a male vocal, 120–150 Hz on a female vocal, removes kick and bass rumble without touching the voice. Second, if hi-hats tick quietly between phrases, a gate or expander with a threshold just above the bleed (often around −45 to −40 dBFS) and a release of 80–150 ms silences the gaps without chopping word endings. Third, a narrow cut of 2–4 dB at a resonant frequency — often a guitar note around 200–400 Hz — can remove a specific instrument that keeps poking through.",
        "Don't over-process. Every filter you add colours the voice. If the isolated vocal will sit under a new beat, a little bleed is masked anyway; clean only what you can hear in context.",
      ],
    },
    {
      heading: "What affects quality most",
      paragraphs: [
        "Source quality matters more than any setting. Low-bitrate MP3 encoding removes high-frequency detail and adds artefacts the model can confuse with breath and sibilance. The arrangement matters next: a voice over a piano is easy; a voice over distorted guitars in the same register is hard. Effects baked into the original mix stay on the vocal: long reverb tails, stereo delays and doubling are part of 'the voice' as far as the model is concerned.",
        "Backing vocals and harmonies are separated together with the lead. If you need only the lead, you'll have to edit the harmonies out by hand where they don't overlap, or accept them as part of the acapella.",
      ],
    },
    {
      heading: "Genre by genre: what to expect",
      paragraphs: [
        "Pop and R&B separate cleanly: vocals are loud, compressed and centred, and arrangements leave space for them. Expect a usable acapella from almost any modern pop master. Hip-hop is similar, though stacked ad-libs and vocal chops used as instruments come out with the main vocal. Electronic music varies: a sung topline over a synth bed isolates well, but vocoded or heavily pitched vocals can be split between the vocal and melody stems.",
        "Rock and metal are the hardest. Distorted guitars occupy the same 1–4 kHz range as the voice and are mixed just as loud, so expect more bleed, especially in choruses. Acoustic and folk recordings are easier, but a vocal recorded with one microphone in a room with the guitar contains the guitar's sound too, and no model can fully separate a sound from its own room. Classical and choral recordings are a special case: a choir is many voices, and the model treats them all as 'vocals', which is usually what you want.",
      ],
    },
    {
      heading: "How to check your result before you use it",
      paragraphs: [
        "Listen in three passes. First, solo the vocal on headphones at a moderate volume and note any bars where instruments are clearly audible. Second, play the vocal at the same time as the instrumental stems at normal balance: if the song sounds like the original, the split is consistent and no part of the voice was lost to the other stems. Third, play the vocal over the beat you plan to use: bleed that's audible solo often disappears in context, and that's the test that matters.",
        "Look as well as listen. On the lane's waveform, the gaps between phrases should be close to flat. Regular spikes in the gaps usually mean hi-hats or a snare are leaking through; a thick, continuous band under the vocal usually means a sustained pad or guitar chord. Knowing which tells you whether a gate (for spikes) or an EQ cut (for a sustained note) is the right fix.",
      ],
    },
    {
      heading: "Common mistakes",
      paragraphs: [
        "Judging the result on laptop speakers, which hide low-frequency bleed you'll hear on a club system. Exporting the vocal as a low-bitrate MP3, then compressing it again later: keep WAV until the final mix. Gating too hard, so the ends of words and breaths are cut off and the vocal sounds robotic. Normalising every separated vocal to 0 dBFS, which leaves no headroom for processing. And assuming that isolating a vocal changes its ownership: the voice still belongs to the artist and label.",
      ],
    },
    {
      heading: "What you can do with an isolated vocal",
      paragraphs: [
        "Put it over a new beat as a remix, combine it with another song's instrumental as a mashup, study a singer's phrasing and breathing, or use it as a guide while learning harmonies. If the song is your own or released under a Creative Commons licence that allows remixing, you can publish the result; if it's a commercial release, keep it for private practice.",
      ],
    },
  ],
  faq: [
    {
      q: "Can I isolate vocals on my phone?",
      a: "Yes: send the song to the split queue and it's separated on a computer, ready in your library a little later. On a laptop or desktop, the split runs directly in your browser.",
    },
    {
      q: "Why is there still some music in my acapella?",
      a: "Instruments that share the voice's frequency range or position in the mix are the hardest to separate. A better source file, a high-pass filter and a gentle gate fix most of it.",
    },
    {
      q: "Does isolating vocals work on rap?",
      a: "Very well: rap vocals are usually dry and upfront in the mix, which is ideal for separation. Heavily layered ad-libs come out with the main vocal.",
    },
    {
      q: "Is a vocal isolated by AI good enough to release?",
      a: "For most pop and hip-hop masters, yes, after a little clean-up. For dense rock mixes, expect some audible bleed. Either way, releasing it needs the rights holders' permission unless the song is yours or under a licence that allows it.",
    },
  ],
  tools: ["acapella-extractor", "vocal-remover", "stem-splitter"],
  related: ["how-to-create-an-acapella", "remove-vocals-from-live-recordings", "what-is-ai-stem-separation"],
  minutes: 6,
  published: "2026-11-20",
  updated: "2026-12-14",
};
