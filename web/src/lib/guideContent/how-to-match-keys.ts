import type { Guide } from "../guides";

export const howToMatchKeys: Guide = {
  slug: "how-to-match-keys",
  name: "How to match keys",
  title: "How to match the keys of two songs",
  description:
    "How to find each song's key, tell whether two keys will clash, and shift one by semitones so a vocal and a beat, or two songs in a mix, sound in tune.",
  h1: "How to match the keys of two songs",
  lead:
    "Two songs in clashing keys sound out of tune together, even when their tempos match perfectly. Matching keys means finding each song's key, checking whether they're compatible, and shifting one by a few semitones if they aren't. This guide covers how keys relate, how to read the Camelot wheel, how far you can shift a voice or a beat, and the mistakes that cause sour mashups.",
  sections: [
    {
      heading: "What a key is, in practice",
      paragraphs: [
        "A song's key is its home note and the scale built on it: A minor, E♭ major and so on. There are 24 keys — 12 notes, each as major or minor. Two songs in the same key share the same set of notes, so their melodies and chords sit together comfortably. Two songs in unrelated keys share few notes, and their melodies rub against each other.",
        "Each major key has a relative minor that uses exactly the same notes: C major and A minor, G major and E minor. Songs in relative keys mix as smoothly as songs in the same key, but the mood shifts between brighter and darker.",
      ],
    },
    {
      heading: "Find each song's key",
      paragraphs: [
        "Run each song through the BPM and key finder. It reports the key and its Camelot code. Analyse the whole song: some songs modulate (move up a key) for the last chorus, and an intro may be in a different key from the rest.",
      ],
      steps: [
        { name: "Analyse both songs", text: "Note the key and Camelot code of each." },
        { name: "Compare the codes", text: "Same code, or one number either side with the same letter, or the same number with the other letter: compatible." },
        { name: "Count the semitones", text: "If not compatible, work out the smallest shift that makes them so — usually one or two semitones up or down." },
        { name: "Shift and listen", text: "Shift the part that tolerates it best (usually the instrumental), then listen to the busiest section of both together." },
      ],
    },
    {
      heading: "Reading the Camelot wheel",
      paragraphs: [
        "The Camelot wheel arranges the 24 keys like a clock: numbers 1 to 12, with A for minor keys and B for major keys. Moving one number round the wheel is moving a fifth, the most consonant step in music. The rules are simple: the same code always works (8A with 8A); one number either side with the same letter works (8A with 7A or 9A); the same number with the other letter is the relative key (8A with 8B).",
        "Two steps away (8A with 10A) is noticeably more tense, and anything further usually clashes. The Camelot wheel guide goes deeper, including energy-boost moves like jumping +2 or +7.",
      ],
    },
    {
      heading: "How far you can shift",
      paragraphs: [
        "Each semitone of pitch shift moves a song one step up or down the chromatic scale and seven steps round the Camelot wheel. On the wheel, +1 semitone from 8A (A minor) gives 3A (B♭ minor); +2 semitones gives 10A (B minor). That's why two codes that look far apart on the wheel can be just one semitone apart.",
        "Instrumentals tolerate ±3 semitones well. Voices are more sensitive: one or two semitones down is usually invisible, one or two up starts to brighten the timbre, and beyond three either way the voice sounds artificial — deep and slow-sounding down, thin and 'chipmunk' up. When you can, shift the beat and leave the vocal alone.",
      ],
    },
    {
      heading: "Matching keys in the Studio and on the decks",
      paragraphs: [
        "In the Studio, putting a vocal on a lane over a beat matches tempo and key automatically; you can then override the pitch of any lane in semitones if you'd rather move the beat than the voice. On the DJ decks, key match shifts the incoming song to sit with the one playing, and each deck shows its Camelot code so you can choose the next song before you need it.",
        "Whatever tool you use, listen in the busiest section, where both songs have the most notes playing. A key clash hides in a sparse intro and appears in the chorus.",
      ],
    },
    {
      heading: "When the detector is wrong",
      paragraphs: [
        "Key detection is reliable on most pop and electronic music, but some songs confuse it: modal songs (Dorian, Mixolydian), songs built on one repeated chord, and songs with heavy distortion. The most common error is confusing a key with its relative major or minor, which doesn't matter for mixing since they share a Camelot number. If two 'compatible' songs still sound wrong, trust your ears: try the shift that sounds best, a semitone at a time.",
      ],
    },
    {
      heading: "A worked example",
      paragraphs: [
        "Your acapella is in F minor, 4A. The beat you love is in G minor, 6A. On the wheel they're two steps apart: workable in a pinch, but the chorus will rub. Count semitones instead: F to G is two semitones up. You could pitch the vocal up two semitones (risky for a voice) or pitch the beat down two semitones to F minor (safe for an instrumental). The beat moves; the vocal stays. Now both are 4A.",
        "A second example: vocal in C major (8B), beat in A minor (8A). They're relative keys — the same notes — so no shift is needed at all. The vocal may feel a touch more melancholy over the minor-key chords, which is often exactly what a remix wants.",
        "A third: vocal in E minor (9A), beat in B♭ minor (3A). That's six semitones apart, a tritone, the furthest any two keys can be. Shifting either part three semitones is too much for a voice, and six is too much for anything. Pick a different beat.",
      ],
    },
    {
      heading: "Keys and energy",
      paragraphs: [
        "Key changes also change how music feels. Moving up the wheel by one number (8A to 9A) tends to lift the energy slightly; moving down relaxes it. Switching from minor to major at the same number (8A to 8B) brightens the mood without any clash. DJs use these moves deliberately: a run of +1 steps through a set builds tension over an hour, and a well-placed minor-to-major change can make a peak feel like a release.",
        "Producers can use the same idea inside a remix. A final chorus pitched up one semitone is the classic pop 'truck driver's gear change'; in a remix built from stems you can do it by shifting every lane up one semitone for the last section. Use it once — twice in a song sounds like a trick.",
      ],
    },
    {
      heading: "Common mistakes",
      paragraphs: [
        "Pitching the vocal instead of the beat, by more than two semitones. Checking compatibility on the intro instead of the chorus. Forgetting that a song modulates for its last chorus, so a mashup that worked for three minutes clashes at the end. Matching key but not tempo, or doing both at once and not knowing which caused an artefact. And ignoring the bass: two bass lines in different keys clash worst of all, so keep only one playing.",
      ],
    },
  ],
  faq: [
    {
      q: "Do I need to know music theory to match keys?",
      a: "No. The Camelot codes do the theory for you: same number, one either side, or the same number with the other letter. Your ears do the final check.",
    },
    {
      q: "Can a major and a minor song be mixed?",
      a: "Yes, especially relative keys like C major and A minor (8B and 8A), which use exactly the same notes. The mood changes, which can be a nice effect in a set.",
    },
    {
      q: "Why does my pitched vocal sound robotic?",
      a: "It's probably shifted too far, or shifted and stretched at the same time by large amounts. Keep vocal shifts within two semitones and move the beat instead where you can.",
    },
  ],
  tools: ["bpm-key-finder", "key-tempo-changer", "mashup-maker", "acapella-extractor"],
  related: ["camelot-wheel-explained", "how-to-match-bpm", "how-to-make-a-mashup"],
  minutes: 6,
  published: "2026-11-20",
  updated: "2026-12-14",
};
