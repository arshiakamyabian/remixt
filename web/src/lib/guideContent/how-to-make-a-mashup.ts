import type { Guide } from "../guides";

export const howToMakeAMashup: Guide = {
  slug: "how-to-make-a-mashup",
  name: "How to make a mashup",
  title: "How to make a mashup of two songs",
  description:
    "How to make a mashup that works: pick two compatible songs, take one's vocal and the other's beat, match tempo and key, arrange it and balance the mix.",
  h1: "How to make a mashup of two songs",
  lead:
    "A mashup puts parts of two or more songs together so they play as one — usually the vocal of one song over the instrumental of another. When it works, the listener hears both songs and something neither had alone. This guide covers how to choose songs that fit, how to prepare the parts, how to arrange and mix them, and the mistakes that turn a mashup into two songs fighting.",
  sections: [
    {
      heading: "Choose songs that fit",
      paragraphs: [
        "Most of a mashup's success is decided before you touch a fader. Look for three things. Tempo: within about 8% of each other, or one roughly half or double the other. Key: the same Camelot code, a neighbour, or the relative major or minor. Character: the vocal should suit the beat's mood — a gentle ballad vocal over an aggressive drill beat can work as contrast, but it's a harder sell than a soul vocal over a warm house groove.",
        "The most reliable formula is a strong, recognisable vocal from one song over a recognisable instrumental hook from another. If the listener can name both songs within ten seconds, the mashup has done half its job.",
        "Run every candidate through the BPM and key finder and keep a short list: song, tempo, key, Camelot code, and whether it has a clean vocal or a strong instrumental. Pairs jump out of a list like that faster than from listening at random.",
      ],
    },
    {
      heading: "Prepare the parts",
      paragraphs: [
        "Split both songs into stems. From the vocal song, keep the vocal; from the beat song, keep drums, bass and melody. Sometimes you'll want more: the first song's bass under the second song's drums, or a melody line from a third song in the bridge. Having everything as stems lets you decide by ear rather than in advance.",
      ],
      steps: [
        { name: "Split both songs", text: "Use the stem splitter or the mashup maker; each song comes out as vocals, drums, bass and melody." },
        { name: "Put the vocal over the beat", text: "In the Studio, drop the vocal on a lane above the other song's beat. Tempo and key are matched and phrases aligned to the beat's downbeats." },
        { name: "Check the first chorus", text: "Listen from a bar before the chorus to a bar after. Timing and key problems show up most here." },
        { name: "Mute what clashes", text: "If the beat song's melody fights the vocal, mute it or turn it down in the vocal's sections." },
      ],
    },
    {
      heading: "Arrange it",
      paragraphs: [
        "Don't just lay one song over the other from start to finish. Build an arrangement with sections of 8 or 16 bars. A simple, effective structure: intro with the beat song's instrumental hook (8–16 bars); verse with the vocal over a reduced beat — drums and bass only (16 bars); chorus with the full beat under the vocal's chorus (8–16 bars); a breakdown with the vocal alone or with pads (8 bars); a final double chorus; an outro on the instrumental hook.",
        "Use the vocal song's structure as a map, but cut it freely. If the second verse is weak, skip it and loop the chorus. If the beat song has a great drop, put the vocal's hook right before it. Mashups are short by nature — three minutes is plenty.",
      ],
    },
    {
      heading: "Mix it",
      paragraphs: [
        "The two songs were mixed by different people for different contexts, so they won't balance on their own. Start with the vocal: set it so every word is clear, then bring the beat up underneath. Cut the beat by 2–4 dB between 2 and 4 kHz while the vocal sings — that's where intelligibility lives, and where the beat's synths and guitars compete with it.",
        "Keep one bass line. If the vocal song's bass bled into the vocal stem, a high-pass at 100–120 Hz on the vocal removes it. Match the spaces: if the vocal has a long reverb and the beat is dry, add a short reverb (around 1 s) to the beat's melody stem so they sound like they're in the same room, or a touch of delay to the vocal so its tail feels intentional.",
        "Leave headroom: peaks around −6 dBFS before export, then raise the level at the end. Check on headphones, a phone speaker and, if you can, a car.",
      ],
    },
    {
      heading: "Sharing your mashup",
      paragraphs: [
        "A mashup of your own songs, or of songs released under CC BY or CC0, can be published on Remixt with credit to every song it uses. A mashup of commercial releases never shows ads or earns, and its rights holders can have it taken down. That's because publishing a mashup means distributing two copyrighted recordings, which needs permission from the owners of both. The guide on remixing legally covers the options.",
      ],
    },
    {
      heading: "Pairings that tend to work",
      paragraphs: [
        "Some combinations come up again and again because the parts naturally fit. A soul, gospel or R&B vocal over a house beat: house sits at 120–126 BPM, and many soul records sit at 60–63 BPM, a clean half-time relationship, and both genres share a love of long, sustained vocal notes. A pop chorus over a drum and bass instrumental: pop at 87 BPM doubles to 174. A rap verse over a slower, sparse instrumental from a different era: rap vocals carry their own rhythm and sit on almost any drum pattern at the right tempo.",
        "Pairings that tend to fail: two dense rock songs, whose guitars fight across the whole mid range; a fast, wordy vocal over a busy beat with lots of melodic movement; and anything that needs more than two semitones of vocal pitch shift.",
        "Don't overlook the instrumental's melody. A beat whose chords move every bar gives the vocal fewer safe notes than one built on a single repeated chord or a two-chord loop. Simple, static instrumentals are the most forgiving partners for a vocal from somewhere else.",
      ],
    },
    {
      heading: "Transitions inside a mashup",
      paragraphs: [
        "If your mashup moves between songs rather than layering them the whole way through, the transitions matter. Use the bass swap: bring the next part in with its bass muted, then swap basses on the first downbeat of a phrase. Use filters: a high-pass sweep on the outgoing beat over 8 bars, released on the downbeat, makes the change feel intentional. And use silence: half a bar of nothing before a drop is the oldest trick in dance music because it works.",
      ],
    },
    {
      heading: "Common mistakes",
      paragraphs: [
        "Two vocals at once: unless it's a deliberate call-and-response, it's noise. Ignoring keys because the tempos match: a semitone off is enough to sound sour. Keeping both bass lines: low-end mud is the most common reason a mashup sounds amateur. Pitching the vocal too far — beyond two semitones it starts to sound processed; move the beat instead. Following one song's structure for four minutes with the other glued on top. And mixing too loud, so the vocal's peaks and the beat's kicks clip together.",
      ],
    },
  ],
  faq: [
    {
      q: "What makes two songs a good mashup?",
      a: "Close tempos (or a half/double relationship), compatible keys, and a vocal whose mood suits the other song's beat. Recognisable hooks from both songs help listeners get it at once.",
    },
    {
      q: "Can I make a mashup of three or more songs?",
      a: "Yes. Each song's stems go on their own lanes. Most good mashups use two or three songs; beyond that it gets hard for listeners to follow.",
    },
    {
      q: "Why does my mashup sound muddy?",
      a: "Usually two bass lines, or too much low-mid energy from both songs around 200–400 Hz. Keep one bass, high-pass the vocal and cut a little low-mid from the beat.",
    },
  ],
  tools: ["mashup-maker", "bpm-key-finder", "acapella-extractor", "vocal-remover"],
  related: ["eq-basics-for-mashups", "how-to-match-keys", "how-to-make-a-remix"],
  minutes: 6,
  published: "2026-11-20",
  updated: "2026-12-14",
};
