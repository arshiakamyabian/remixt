import type { Guide } from "../guides";

export const howToDjWithStems: Guide = {
  slug: "how-to-dj-with-stems",
  name: "How to DJ using stems",
  title: "How to DJ using stems: a practical guide",
  description:
    "How to DJ with stems: kill a vocal for an instant instrumental, swap basslines in a blend, build live mashups and keep two songs in key and in time.",
  h1: "How to DJ using stems",
  lead:
    "A stem DJ treats each song as four parts — vocals, drums, bass and melody — instead of one finished mix. That turns an ordinary transition into an arrangement: the next song's drums under this one's vocal, the bass handed over on the downbeat, a live acapella over a new beat. This guide covers what stems change, the moves to learn first, how to prepare a set, and the mistakes that make stem mixes sound worse than a plain crossfade.",
  sections: [
    {
      heading: "What stems change in a mix",
      paragraphs: [
        "With a stereo track you can only fade and EQ. A three-band EQ is a blunt tool: cutting the lows of the outgoing song removes its bass and its kick, and cutting the mids takes the vocal along with the synths. With stems you choose what plays: kill the vocal on the outgoing song so two vocals never clash, keep the incoming drums alone for eight bars of build, or drop the melody for a stripped-down breakdown.",
        "Songs from your Remixt library load onto the DJ decks as their stems, with a kill button for each part on both decks — Vocals, Drums, Bass and Melody, or Vocals and Beat for a song split in two. Split a song first with the stem splitter to get all four.",
      ],
    },
    {
      heading: "Four moves to learn first",
      paragraphs: ["Each of these works on any two songs that are in time and in a compatible key. Practise each one on the same pair of songs until it feels automatic before moving to the next."],
      steps: [
        { name: "The instant instrumental", text: "Kill the vocal on the playing deck under a talk-over, or to let the next song's vocal come in early." },
        { name: "The bass swap", text: "Blend both songs with the incoming bass killed, then swap on a downbeat: one bass out, the other in. Two basses at once is what makes blends muddy." },
        { name: "Drums-first intro", text: "Bring in only the next song's drums under the current one, then the rest of it on the phrase." },
        { name: "The live mashup", text: "Kill everything but the vocal on one deck and everything but the beat on the other, and play them together as long as it works." },
      ],
    },
    {
      heading: "Count in phrases",
      paragraphs: [
        "Almost all dance music is built in phrases of 8, 16 and 32 bars. A transition that starts on the first beat of a 16-bar phrase sounds planned; one that starts two bars late sounds like an accident, even if the beats are perfectly synced. Watch for the cues: a crash cymbal, a new instrument entering, a filter opening. Those mark the start of a phrase.",
        "Plan stem moves on phrase boundaries. A good default for a house or techno blend: at the start of the outgoing song's outro, bring in the incoming drums only (16 bars); at the next phrase, swap the bass (one downbeat); at the next, bring in the incoming melody and kill the outgoing melody; finally fade the outgoing drums over 8 bars. That's a 48-bar transition that never has two basses or two vocals at once.",
      ],
    },
    {
      heading: "Keep the songs in time and in key",
      paragraphs: [
        "Stems make clashes more obvious, not less: an acapella over the wrong key sounds wrong at once, where the full mix would have hidden it under drums. Sync locks the tempos and beats; key match shifts the incoming song to sit with the playing one. Each deck shows its key as a Camelot code, so you can plan which songs follow which.",
        "Keep tempo changes small. Moving a song more than about 6% from its original tempo starts to change its feel, and vocals stretched further start to sound artificial. If your next song is 10 BPM away, use a drums-only bridge or a short break to change tempo gradually over several songs.",
      ],
    },
    {
      heading: "Prepare your set",
      paragraphs: [
        "Before a set, run your songs through the BPM and key finder and note tempo and Camelot code, so you can pick neighbours on the wheel without guessing. Group them into blocks of similar tempo, and within each block order them so the Camelot number moves by one step at a time. Mark which songs have clean acapellas — a vocal that separates well is a mashup waiting to happen — and which have long drum intros.",
        "Have two or three 'safe' transitions planned for each song, and one 'risky' one you'll try only if the room is with you.",
      ],
    },
    {
      heading: "Practise, then record",
      paragraphs: [
        "Auto-mix plays a whole transition while showing each step on the same controls you use, which is a quick way to learn what a good blend sounds like. When you're ready, record the set and save it as an MP3. A recorded set of commercial songs is for your own practice; playing commercial music in public or streaming it usually needs a venue or platform licence.",
      ],
    },
    {
      heading: "Building a live mashup that lasts",
      paragraphs: [
        "The live mashup is the move crowds remember, and the one that goes wrong most often. Three things make it work. First, the key: an acapella sits on a beat only if their Camelot codes are the same or neighbours, so check before you commit and use key match if they're one step apart. Second, the structure: start the vocal at the beginning of a phrase on the beat deck, so the chorus lands where the beat builds. Third, the length: a mashup that runs for one chorus is a highlight; one that runs for four minutes exposes every bar where the two songs disagree.",
        "Keep the vocal's level about 2–3 dB above where it would sit in its own song, because the new beat wasn't mixed to leave room for it. If it still gets lost, kill the beat deck's melody stem: that's usually where the clash is, in the same 1–4 kHz range as the voice.",
        "Have an exit planned before you start. The simplest is to bring the vocal deck's own beat back in on a phrase, turning the mashup back into the original song, and carry on from there.",
      ],
    },
    {
      heading: "Common mistakes",
      paragraphs: [
        "Using every stem trick in every transition: kills are spice, and a set where something is always being muted sounds nervous. Letting two vocals overlap: even in the same key, two lyrics at once are noise. Forgetting the bass: the swap is the single move that does most for clarity. Mixing on laptop speakers, which hide the low-end clashes a club system exposes. Killing a stem abruptly in the middle of a phrase: the gap is louder than the part you removed, so make kills on the downbeat of a new phrase or ride the level down over a bar. And trusting sync for phrasing: sync aligns beats, not phrases, so you still need to count.",
      ],
    },
  ],
  faq: [
    {
      q: "Do I need a controller to DJ with stems?",
      a: "No. Remixt's decks work with a mouse, a keyboard or a touch screen, and also take a MIDI controller if you have one.",
    },
    {
      q: "Do stems cost sound quality?",
      a: "All four stems together sound close to the original. A part on its own can show small traces of the others, which disappear in a busy club mix.",
    },
    {
      q: "How long should a stem transition be?",
      a: "For house and techno, 32 to 64 bars is common. For hip-hop and pop, 8 to 16 bars, or a quick cut on a downbeat. Match the genre's pace.",
    },
    {
      q: "Which songs work best for stem DJing?",
      a: "Songs with clear, well-separated parts: a strong vocal, a distinct bass line and punchy drums. Dense, heavily distorted mixes separate less cleanly, so their stems are better used whole than soloed.",
    },
  ],
  tools: ["stem-splitter", "bpm-key-finder", "acapella-extractor"],
  related: ["dj-transitions-with-stems", "how-to-match-bpm", "camelot-wheel-explained"],
  minutes: 6,
  published: "2026-11-20",
  updated: "2026-12-14",
};
