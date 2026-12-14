import type { Guide } from "../guides";

export const howToMatchBpm: Guide = {
  slug: "how-to-match-bpm",
  name: "How to match BPM",
  title: "How to match the BPM of two songs",
  description:
    "How to match the tempo of two songs for a mix, remix or mashup: measure BPM, choose which song to stretch, use half and double time, and avoid drift.",
  h1: "How to match the BPM of two songs",
  lead:
    "Matching BPM means making two pieces of music play at the same tempo, so their beats land together. It's the first thing a DJ does in every transition and the first thing a producer does when putting a vocal on a new beat. This guide explains how to measure tempo, how far you can stretch a song before it sounds wrong, which song to move, and how to keep two songs locked once they're matched.",
  sections: [
    {
      heading: "What BPM measures",
      paragraphs: [
        "BPM — beats per minute — counts the main pulse of a song, the beat you'd tap your foot to. A house track at 124 BPM has 124 kick drums a minute; a hip-hop beat at 90 BPM has 90 pulses, even if the hi-hats play twice as fast. Tempo is about the pulse, not the busiest instrument.",
        "Because of that, the same song can reasonably be counted at two tempos. A trap beat at 140 BPM is often felt at 70; a drum and bass track at 174 can be counted at 87. Detectors sometimes report the 'other' one. Neither is wrong, but you need to know which one you're working with before you compare two songs.",
      ],
    },
    {
      heading: "Measure both songs",
      paragraphs: [
        "Start by measuring rather than guessing. The BPM and key finder analyses the whole song and reports its tempo along with its key. Tapping along works in a pinch, but an error of 1 BPM — easy to make by hand — means the beats drift apart by a whole beat in about 60 bars at 120 BPM.",
      ],
      steps: [
        { name: "Analyse each song", text: "Drop each song on the BPM and key finder and write down the tempo to one decimal place." },
        { name: "Check for half and double", text: "If one reads 70 and the other 140, they're already compatible: one bar of the slow song is two bars of the fast one." },
        { name: "Work out the difference", text: "Divide the larger tempo by the smaller. A result of 1.06 means a 6% stretch; under about 1.08 is usually safe." },
        { name: "Choose what to move", text: "Decide which song gets stretched, using the rules in the next section, then match it in the Studio or on the DJ decks." },
      ],
    },
    {
      heading: "How far you can stretch",
      paragraphs: [
        "Modern time-stretching changes speed without changing pitch, but every algorithm has limits. As a rule of thumb: up to ±4% is inaudible on almost anything; ±4–8% is fine for drums and most instruments and acceptable for vocals; beyond ±8% voices start to sound processed — consonants smear, vibrato sounds wobbly. Drums tolerate stretching best, then bass, then pads; solo voices and acoustic instruments are the most sensitive.",
        "So if you're putting a 100 BPM vocal on a 92 BPM beat, an 8% stretch, consider meeting in the middle at 96 BPM: the vocal moves 4% and the beat 4%, and neither sounds stretched. If the gap is bigger, look for a half/double relationship or choose a different song.",
      ],
    },
    {
      heading: "Which song should move?",
      paragraphs: [
        "In a remix, move the beat and keep the vocal close to its original tempo: listeners know how the singer sounds, and that's what they'll notice changing. In a DJ mix, move the incoming song to match the one playing, so the dance floor's tempo stays steady. In a mashup of two songs, move whichever has fewer exposed sustained sounds — a song with long piano chords hides stretching better than one with a solo voice.",
        "If you're shifting key as well as tempo, remember that changing one doesn't change the other on modern tools. Do the tempo match first, then the key match, and listen after each.",
      ],
    },
    {
      heading: "Lining up the beats",
      paragraphs: [
        "Matching tempo makes the songs run at the same speed; you still need them to start together. Line up the first downbeat of a bar in one song with the first downbeat of a bar in the other — usually a kick drum or the first word of a phrase. In the Studio, a vocal dropped on a lane over a beat is matched in tempo and key and its phrases are aligned to the beat's downbeats; listen to the first chorus and nudge if it's not quite right.",
        "On the DJ decks, sync locks both tempo and beat position. Without sync, match the tempo with the pitch fader and correct small drifts by nudging the jog wheel; that's how vinyl DJs learned and it trains your ears.",
      ],
    },
    {
      heading: "Songs that don't have a steady tempo",
      paragraphs: [
        "Recordings made without a click track drift: a live band might play a verse at 118 and a chorus at 121. A single BPM figure is an average. If you're laying a programmed beat under a song like this, it will drift in and out of time. The options are to cut the song into sections and match each one separately, to choose a passage that holds steady, or to accept a looser, live feel and use drums that don't expose timing as harshly.",
      ],
    },
    {
      heading: "A worked example",
      paragraphs: [
        "Say you want to put the vocal from a pop song at 104 BPM over a house beat at 124 BPM. The ratio is 124 ÷ 104 = 1.19, a 19% stretch: far too much for a voice. Half of 124 is 62, which is even further away. So this pair doesn't match directly.",
        "Option one: slow the house beat down. At 112 BPM it's still recognisably house-adjacent (more like a slow 'deep' groove), and the vocal only needs a 7.7% stretch. Meet in the middle at 108 and both parts move under 4%. Option two: speed the vocal up to 116 and slow the beat to 116, an 11.5% and 6.5% change — the vocal will sound slightly rushed. Option three: find a different vocal closer to 124, or a beat closer to 104. In practice, option one usually sounds best, and option three is often the honest answer.",
        "Now a second pair: a hip-hop vocal at 88 BPM over a trap beat at 140. Half of 140 is 70; 88 ÷ 70 = 1.26 — no good. But a drill beat at 144 counted in half time is 72, and a vocal at 88 is still far. Try a boom-bap beat at 90: a 2.3% change, inaudible. Matching tempo is often about choosing the right partner, not forcing the wrong one.",
      ],
    },
    {
      heading: "Tempo and feel",
      paragraphs: [
        "Two songs at the same BPM can still feel different. Swing, where every second sixteenth note is pushed late, makes a beat feel looser; a vocal recorded over a swung groove can sound behind the beat over straight, quantised drums. If a matched pair feels uncomfortable, try 10–20% swing on the new drums, or choose drums with a similar feel. Likewise, a song with a half-time feel at 140 BPM sits with 70 BPM material in mood, not with 140 BPM techno.",
      ],
    },
    {
      heading: "Common mistakes",
      paragraphs: [
        "Comparing a song's half-time tempo with another's full tempo and concluding they're incompatible. Rounding 123.6 to 124 and wondering why the songs drift after a minute. Stretching a vocal 12% because it's 'close enough'. Matching tempo but not phrase, so the downbeats line up but the chorus of one song lands in the middle of the other's verse. And relying on your eyes alone: waveforms help, but ears decide.",
      ],
    },
  ],
  faq: [
    {
      q: "Does changing the BPM change the key?",
      a: "Not with time-stretching, which keeps the pitch while changing the speed. Only old-style speed changes, like speeding up a record, raise the pitch with the tempo.",
    },
    {
      q: "What BPM is most common in dance music?",
      a: "House sits around 120–128 BPM, techno 125–135, drum and bass 170–176. Hip-hop is usually 80–100 BPM, and pop spreads widely between 90 and 130.",
    },
    {
      q: "Can two songs with very different tempos be mixed?",
      a: "Yes, if one is close to half or double the other, or by bridging through a drums-only section or a short break. A direct 20% stretch rarely sounds good.",
    },
  ],
  tools: ["bpm-key-finder", "mashup-maker", "remix-maker"],
  related: ["how-to-match-keys", "how-to-make-a-mashup", "dj-transitions-with-stems"],
  minutes: 6,
  published: "2026-11-20",
  updated: "2026-12-14",
};
