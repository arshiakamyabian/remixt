import type { Guide } from "../guides";

export const camelotWheelExplained: Guide = {
  slug: "camelot-wheel-explained",
  name: "The Camelot wheel explained",
  title: "The Camelot wheel explained for DJs",
  description:
    "How the Camelot wheel works: what the numbers and letters mean, which keys mix together, energy-boost moves, and how to plan a harmonic DJ set or mashup.",
  h1: "The Camelot wheel, explained",
  lead:
    "The Camelot wheel is a chart that turns musical keys into simple codes — 8A, 5B, 12A — so you can tell at a glance which songs will sound good together. It's the standard tool for harmonic mixing, used by DJs, mashup producers and remixers who don't want to work through music theory every time they choose the next song. This guide explains how the wheel is built, the rules for compatible keys, the bolder moves that change a set's energy, and how to use it in practice.",
  sections: [
    {
      heading: "Where the wheel comes from",
      paragraphs: [
        "Musicians have long used the circle of fifths, a diagram that arranges the 12 major keys so that neighbours share all but one note. The Camelot system, popularised by the Mixed In Key software, renames those positions with clock numbers 1 to 12 and adds letters: A for the minor keys on the inner ring, B for the major keys on the outer ring. The result is the same harmony, with labels anyone can compare.",
        "Each minor key sits next to its relative major — the major key that uses exactly the same notes. 8A is A minor; 8B is C major. Both use only the white keys of a piano.",
      ],
    },
    {
      heading: "The full map",
      paragraphs: [
        "Minor keys (A): 1A A♭ minor, 2A E♭ minor, 3A B♭ minor, 4A F minor, 5A C minor, 6A G minor, 7A D minor, 8A A minor, 9A E minor, 10A B minor, 11A F♯ minor, 12A D♭ minor.",
        "Major keys (B): 1B B major, 2B F♯ major, 3B D♭ major, 4B A♭ major, 5B E♭ major, 6B B♭ major, 7B F major, 8B C major, 9B G major, 10B D major, 11B A major, 12B E major.",
        "You don't need to memorise these; the BPM and key finder and the DJ decks show the code for every song. But knowing that 8A/8B are 'all white keys' and that each step round the wheel adds or removes one sharp or flat helps the system make sense.",
      ],
    },
    {
      heading: "The four safe moves",
      paragraphs: [
        "From any song, four next keys are almost guaranteed to sound smooth. Same code: 8A to 8A, the safest of all. One step clockwise: 8A to 9A, which lifts the energy slightly. One step anticlockwise: 8A to 7A, which relaxes it. Switch letter at the same number: 8A to 8B, from minor to its relative major, a change of mood without a change of notes.",
      ],
      steps: [
        { name: "Find the current code", text: "Read the playing song's Camelot code, for example 8A." },
        { name: "List the neighbours", text: "8A, 7A, 9A and 8B are your safe options." },
        { name: "Filter by tempo", text: "Among songs in those keys, choose ones within about 6% of the current tempo." },
        { name: "Pick by energy", text: "Clockwise to build, anticlockwise to cool down, switch letter to change mood." },
      ],
    },
    {
      heading: "Bolder moves",
      paragraphs: [
        "Experienced DJs also use a few riskier jumps. Two steps clockwise (8A to 10A) is an 'energy boost': it's a whole tone up, noticeably brighter, and works best through a short break or a drums-only section. Seven steps (8A to 3A) is one semitone up — far on the wheel but close in pitch; it's the pop key-change lift and can work across a breakdown. Diagonal moves, such as 8A to 9B, combine a step and a mood change and are best kept for moments when the vocals of one song are out.",
        "These moves work because the clash is short and intentional. Use them at a transition point, not under a long blend where both songs play for 32 bars.",
      ],
    },
    {
      heading: "Using the wheel for mashups and remixes",
      paragraphs: [
        "In a mashup, the vocal's code and the beat's code should be the same, neighbours or relatives. If they aren't, the wheel tells you how far apart they are, and from that you can work out the shift: moving one semitone up adds 7 to the number (wrapping round after 12), and moving one semitone down subtracts 7. So 8A up a semitone is 3A, and 8A down a semitone is 1A.",
        "To fix a clash, shift whichever part tolerates it best — usually the instrumental — by the smallest number of semitones that lands it on a compatible code. The key and tempo changer and the Studio's per-lane pitch both do this in semitones.",
      ],
    },
    {
      heading: "Planning a harmonic set",
      paragraphs: [
        "Before a set, tag every song with its tempo and Camelot code. Sort them into tempo groups, then within each group look for chains: 5A, 6A, 7A, 7B, 8B. A chain of single steps can carry a whole hour, and because each step is safe, you're free to focus on phrasing and stem moves instead of worrying about clashes.",
        "Leave room for exceptions. A song that's perfect for the moment but two steps away can still be played: bring it in with a drum-only intro, or after a short break where nothing harmonic is playing.",
      ],
    },
    {
      heading: "An example run",
      paragraphs: [
        "Here's how a 30-minute warm-up block might move. Start at 5A (C minor) at 120 BPM, a moody opener. Step to 6A (G minor), then 6B (B♭ major) as the room fills and the mood brightens. Move to 7B (F major), then back to the minor ring at 7A (D minor) for a darker, driving section, nudging the tempo up to 122. Finish the block at 8A (A minor), then use a drums-only bridge to jump to 10A (B minor) as an energy boost into the next hour.",
        "Every step except the last is one of the four safe moves, so each blend can run long without clashing. The one bold jump is placed where no harmonic parts overlap. That's the whole method: safe steps most of the time, a planned risk at the right moment.",
      ],
    },
    {
      heading: "Limits of the wheel",
      paragraphs: [
        "The wheel describes a song's main key. It can't account for songs that modulate, songs that borrow chords from other keys, or modal music that sits between a major and minor key. Detection can also be wrong — most often by confusing a key with its relative, which doesn't matter since they share a number. Compatible codes make a good mix likely, not certain: two songs in 8A with busy, clashing melodies can still sound crowded. Your ears always get the last word.",
      ],
    },
    {
      heading: "Common mistakes",
      paragraphs: [
        "Treating the wheel as a rule rather than a guide, and refusing a great song because it's two steps away. Using the wrong ring: mixing 8A into 9B and calling it a neighbour. Forgetting that pitch-shifting a song changes its code — after a key change, re-read the code rather than using the one in your notes. And ignoring tempo: perfectly compatible keys don't help if the songs are 15% apart in BPM.",
      ],
    },
  ],
  faq: [
    {
      q: "Is the Camelot wheel the same as the circle of fifths?",
      a: "It's the circle of fifths with simpler labels: numbers 1–12 for positions and A/B for minor/major. The harmony is the same.",
    },
    {
      q: "What does 8A mean?",
      a: "8A is A minor. The number is its position on the wheel and the A means minor; 8B, its relative major, is C major.",
    },
    {
      q: "Do I need to use the Camelot wheel to DJ?",
      a: "No, but it makes harmonic mixing much easier. Many great DJs mix by ear; the wheel just tells you in advance what your ears would find out.",
    },
    {
      q: "Why are two keys far apart on the wheel only a semitone apart?",
      a: "The wheel is ordered by fifths, not by pitch. One semitone up is seven steps round the wheel, so 8A and 3A are close in pitch but far apart harmonically.",
    },
  ],
  tools: ["bpm-key-finder", "key-tempo-changer", "mashup-maker"],
  related: ["how-to-match-keys", "dj-transitions-with-stems", "how-to-dj-with-stems"],
  minutes: 6,
  published: "2026-12-14",
  updated: "2026-12-14",
};
