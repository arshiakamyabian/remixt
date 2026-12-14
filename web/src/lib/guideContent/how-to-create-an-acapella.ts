import type { Guide } from "../guides";

export const howToCreateAnAcapella: Guide = {
  slug: "how-to-create-an-acapella",
  name: "How to create an acapella",
  title: "How to create an acapella from a song",
  description:
    "How to make an acapella that's ready to use: separate the vocal, clean the gaps, label its tempo and key, and export a WAV that lines up with any beat.",
  h1: "How to create an acapella you can use",
  lead:
    "An acapella is more than a separated vocal: it's a vocal that's clean between phrases, labelled with its tempo and key, and exported so it lines up from the first beat. That's what lets you — or another producer — drop it on a beat and start working at once. This guide walks through each stage, with the settings that work and the mistakes that make an acapella hard to use.",
  sections: [
    {
      heading: "Start from the best source",
      paragraphs: [
        "Separation can only keep what's in the file. A lossless file (WAV or FLAC) or a 320 kbps MP3 gives a noticeably cleaner acapella than a video rip, which has usually been compressed twice. Use the album version: radio edits are often fine, but live versions carry crowd noise and remasters sometimes add stereo widening that smears the vocal across the channels.",
        "If you're making an acapella of your own song, skip separation entirely: export the vocal bus from your project, with or without effects. A real multitrack beats any model.",
      ],
      steps: [
        { name: "Split the song", text: "Drop it on the acapella extractor; the vocal comes out on its own in your browser." },
        { name: "Check it end to end", text: "Listen through once with the vocal alone, on headphones, noting the bars where bleed is audible before you start cleaning." },
        { name: "Measure tempo and key", text: "Run the original through the BPM and key finder and note the tempo, key and Camelot code." },
      ],
    },
    {
      heading: "Clean the gaps, not the voice",
      paragraphs: [
        "Most of what makes an acapella sound 'separated' lives in the silences: a cymbal between lines, a ghost of the snare, a sustained synth note at the end of a chorus. Cutting those stretches to silence in the Studio does more than any filter, and leaves the voice itself untouched. Leave 50–100 ms before each phrase so breaths and consonants aren't clipped, and fade the edges over 5–10 ms to avoid clicks.",
        "Then shape the voice gently. A high-pass at 80–100 Hz removes kick and bass rumble; for a high female vocal you can go up to 120–150 Hz. A cut of 2–3 dB with a narrow Q where bleed collects — often a guitar or piano note between 200 and 500 Hz — removes a specific ghost instrument. Avoid heavy de-essing and broad high cuts: sibilance is part of what makes a vocal intelligible over a dense beat.",
        "Leave the vocal's own reverb alone. Removing reverb from a separated vocal is harder than adding a new one later, and de-reverb processing at strong settings makes voices sound phasey and thin.",
      ],
    },
    {
      heading: "Label its tempo and key",
      paragraphs: [
        "An acapella without a tempo is hard to use. The vocal keeps the song's tempo and key, so the numbers you measured from the original apply. The Camelot code tells DJs and producers at a glance what it fits with: an 8A acapella sits on beats in 7A, 8A, 9A and 8B.",
        "Put both in the file name — 'Song (Acapella) 92 BPM 8A.wav' — so nobody has to measure again. If the tempo isn't a whole number (some older records sit at 91.6 BPM), write the exact figure: a rounded tempo drifts by a beat every few minutes.",
      ],
    },
    {
      heading: "Export it so it lines up",
      paragraphs: [
        "Keep the vocal lane where it starts, at the very beginning of the song, and use Export lane as a WAV. The file then starts at the song's first sample, so anyone who knows the original's tempo can drop it at bar one and it stays on the grid. Don't trim the silence at the start: that silence is what keeps the first word on the right beat.",
        "Export at the song's original sample rate, usually 44.1 kHz, and keep 24-bit if you can. Peak level around −3 to −1 dBFS is plenty; normalising to 0 dBFS leaves the next producer no headroom.",
        "Before you share it, test it the way others will use it: put it over a different beat in the mashup maker. Bleed you didn't hear on its own shows up quickly against new drums, and a vocal that starts late or drifts tells you the export moved.",
      ],
    },
    {
      heading: "Sharing an acapella",
      paragraphs: [
        "An acapella of your own song, or of a song released under CC BY or CC0, can be shared: on Remixt, save the split to your library and make it public, and other members can find the vocal, preview it and drop it into the Studio, with the credit attached. An acapella of a commercial release stays private: it's yours to practise with, but sharing it is distributing someone else's recording.",
      ],
    },
    {
      heading: "Fixing timing problems",
      paragraphs: [
        "Most commercial songs since the 1990s were recorded to a click, so their acapellas stay on a fixed grid. Older recordings and live-band records weren't: the tempo breathes, speeding up in choruses and relaxing in verses by one or two BPM. Over a programmed beat, that drift becomes audible within a few bars.",
        "There are two fixes. For short sections, cut the vocal into phrases and line each one up with the beat's bar lines by hand; nobody hears the edit if you cut in the silence before a phrase. For whole songs, measure the tempo at several points — the first verse, the first chorus and the last chorus — and note the range in the file name ('88–91 BPM') so the next producer knows to expect it.",
        "A related problem is swing. A vocal sung over a swung beat has its syllables placed slightly late on the off-beats. Over a straight, quantised beat it can feel lazy; over a beat with similar swing it locks in. If an acapella feels 'off' despite matching tempo, try adding 10–20% swing to the new drums before you move the vocal.",
      ],
    },
    {
      heading: "Checklist before you call it finished",
      paragraphs: [
        "The file starts at the original song's first sample. The gaps between phrases are silent or nearly silent. A high-pass filter removes rumble below the voice. The peak level is between −3 and −1 dBFS. The file is a WAV at the original sample rate. The name includes tempo, key and Camelot code. And you know whether you have the right to share it — if not, it stays private.",
      ],
    },
    {
      heading: "Common mistakes",
      paragraphs: [
        "Trimming the start of the file, so the acapella no longer begins on the song's first beat. Exporting as a low-bitrate MP3, which adds new artefacts to an already separated signal. Gating so hard that word endings and breaths disappear, making the vocal sound chopped. Rounding the tempo and causing drift. Forgetting the key, so producers have to guess and often pitch the vocal into the wrong one.",
        "And over-cleaning: chasing the last trace of bleed with stacked filters until the voice itself sounds like it's coming through a phone. A little bleed under a new beat is inaudible; a thin vocal never is.",
      ],
    },
  ],
  faq: [
    {
      q: "What's the difference between an acapella and a vocal stem?",
      a: "A vocal stem is any vocal track. An acapella is a vocal meant to be used on its own: clean between phrases, starting on the beat grid, and labelled with tempo and key.",
    },
    {
      q: "Should an acapella be dry or wet?",
      a: "Producers prefer dry, but a separated vocal keeps the reverb that was on it. Leave it as it is and let the new mix's reverb blend with it; heavy de-reverb usually costs more clarity than it gains.",
    },
    {
      q: "How long should an acapella file be?",
      a: "As long as the original song, from its first sample. Cutting it to the vocal parts only makes it hard to line up; silence costs almost nothing in a WAV.",
    },
  ],
  tools: ["acapella-extractor", "bpm-key-finder", "mashup-maker"],
  related: ["how-to-isolate-vocals", "how-to-make-a-mashup", "camelot-wheel-explained"],
  minutes: 6,
  published: "2026-11-20",
  updated: "2026-12-14",
};
