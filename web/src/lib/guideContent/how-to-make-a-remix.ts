import type { Guide } from "../guides";

export const howToMakeARemix: Guide = {
  slug: "how-to-make-a-remix",
  name: "How to make a remix",
  title: "How to make a remix: a step-by-step guide",
  description:
    "How to make a remix of any song, step by step: get the stems, choose what to keep, match tempo and key, build a new arrangement, then mix and share it.",
  h1: "How to make a remix of any song",
  lead:
    "A remix keeps something recognisable from a song — usually the vocal — and puts it in a new setting: a different beat, tempo, structure or genre. The work comes down to six steps: get the song's parts, choose what to keep, make the new parts fit in tempo and key, build an arrangement, mix it so it sounds finished, and release it in a way that respects the people who made the original.",
  sections: [
    {
      heading: "1. Get the parts of the song",
      paragraphs: [
        "Official stems are rare, so most remixes start by separating a finished song. An AI splitter rebuilds each instrument from the mix instead of filtering it, which keeps the vocal clean enough to sit on a new beat. The better the source file, the cleaner the parts: a WAV, FLAC or 320 kbps MP3 gives the model more detail than a 128 kbps download or a recording of a video.",
        "If the artist has released stems for a remix contest, or published the song under a Creative Commons licence with stems, use those first. They are cleaner than anything a splitter can produce, and they come with permission to remix.",
      ],
      steps: [
        { name: "Split the song", text: "Drop the song on the stem splitter or the remix maker. It's separated in your browser into vocals, drums, bass and melody." },
        { name: "Listen to each part alone", text: "Solo each lane in turn and note what's really there: a hook you hadn't noticed, a bass line worth keeping, an ad-lib for a drop, a bar where the vocal is dry and exposed." },
        { name: "Write down tempo and key", text: "Run the song through the BPM and key finder and write both down, with the Camelot code. You'll need them for every decision that follows." },
      ],
    },
    {
      heading: "2. Decide what the remix keeps",
      paragraphs: [
        "The vocal is the usual anchor: listeners recognise a song by its voice and its hook. Some remixes keep only the chorus; others keep the whole vocal and replace everything under it. A beat-led remix can do the opposite and keep the original groove under a new vocal or a new topline.",
        "Pick a direction before you start moving clips, and describe it in one sentence: a slower, sadder version at 80 BPM; a club edit at 124 BPM with a four-on-the-floor kick; a drum and bass flip at 174 BPM. That sentence decides the tempo, the key and which parts you'll need from elsewhere, and it stops you from spending an hour trying every idea at once.",
        "Genres have typical tempo ranges that are worth knowing: hip-hop 80–100 BPM, house 120–128, techno 125–135, trap 130–150 (often felt at half time), drum and bass 170–176. Moving a vocal from 100 to 124 BPM is a 24% stretch, which is too far for most voices; moving it to 87 or 128 is either a half-time feel or a short stretch. Choose a target that's close to the original tempo or to a simple multiple of it.",
      ],
    },
    {
      heading: "3. Make the new parts fit",
      paragraphs: [
        "Two things decide whether parts from different places work together: tempo and key. Within about 6–8% the vocal can be stretched to the beat's tempo without sounding processed; a song at half or double the tempo lines up as it is. Beyond that, consider moving the beat instead of the vocal, since drums tolerate stretching better than voices.",
        "For key, the Camelot wheel is the fastest check: the same number, or one step either side, sounds consonant. If your vocal is 8A (A minor) and your beat is 10A (B minor), shift one of them by two semitones. Prefer moving the instrumental: a voice pitched up more than two or three semitones starts to sound thin and 'chipmunked', while a beat moved by the same amount usually goes unnoticed.",
        "In the Studio, put the vocal on a lane over the new beat and Remixt matches the tempo and key for you, then lines the vocal's phrases up with the beat's downbeats. Check the result by ear on the first word of a chorus: if it lands a fraction early or late, nudge the clip rather than accepting 'close enough', because timing errors are what listeners notice first.",
      ],
    },
    {
      heading: "4. Build a new arrangement",
      paragraphs: [
        "A remix shouldn't follow the original's structure bar for bar. Cut the vocal into clips and rearrange them: open with the hook, loop a line as a build, leave a gap before the drop. Work in blocks of 8 and 16 bars, because that's how listeners and DJs count; a section of 12 or 14 bars feels like a mistake unless it's clearly deliberate.",
        "A dependable club structure is: intro 16 bars (drums only, so DJs can mix in), build 8 bars (add the vocal hook, filter rising), drop 16 bars, breakdown 16 bars (drums out, vocal and pads), second build 8 bars, second drop 16 bars, outro 16 bars (drums only again). Pop-length remixes can halve those numbers.",
        "Contrast keeps a remix alive: take the drums out for a breakdown, filter the beat before the chorus, double a line with an echo. If you're stuck, the AI producer suggests edits like these for your project, and each one can be undone.",
      ],
    },
    {
      heading: "5. Mix it so it sounds finished",
      paragraphs: [
        "Balance first, then EQ, then effects. Set the vocal level so every word is understandable at a quiet listening volume, then bring the beat up underneath it. Keep your loudest peaks around −6 dBFS while you mix: that headroom prevents clipping when you add EQ boosts and effects later.",
        "Give each part its own space. High-pass the vocal at 80–100 Hz to remove rumble the splitter left in. Cut the beat by 2–3 dB around 2–4 kHz while the vocal is playing, which is where intelligibility lives. Keep only one source of sub-bass below 60 Hz — if both the original bass stem and your new bass play, mute one. A short plate reverb (0.8–1.2 s) and a quarter-note delay mixed low help glue a borrowed vocal into its new room.",
        "Listen on at least two systems — headphones and a phone speaker — before you call it done. A remix that only works on studio monitors will not work where people actually listen.",
      ],
    },
    {
      heading: "6. Export and share it the right way",
      paragraphs: [
        "Export the remix as a WAV if you'll master it or send it to someone else, and as an MP3 if it's ready to play. On Remixt, a remix of your own music or of Creative Commons songs (CC BY or CC0) can be published with its own page and player, credits to the songs it came from, and a place on Remixt radio.",
        "A remix of a commercial release is marked as one: it never shows ads, earns nothing and isn't offered to search engines, and its rights holders can have it taken down. That isn't a technical limit, it's copyright: publishing a remix of someone else's song needs permission from the people who own the song and the recording. The guide on remixing legally explains how to get it.",
      ],
    },
    {
      heading: "Common mistakes",
      paragraphs: [
        "Stretching a vocal too far. More than about 8% faster or slower and the voice sounds artificial; pick a target tempo close to the original or a half/double relationship. Ignoring the key: a vocal that's one semitone off the beat sounds 'wrong' even to people who can't say why. Leaving two bass lines playing: low-end mud is the most common reason a home remix sounds amateur.",
        "Copying the original arrangement. If the remix has the same structure, only a different drum sound, it's an edit, not a remix. Mixing too loud: pushing the master into the red feels exciting for a minute and fatiguing after three. And finally, publishing before checking the rights — it's the fastest way to lose the remix and the account it's on.",
      ],
    },
  ],
  faq: [
    {
      q: "Is it legal to remix a song?",
      a: "Making a remix for practice and private listening is generally fine. Publishing or selling a remix of someone else's song needs permission from the rights holders. On Remixt, only remixes of original or Creative Commons music can show ads and earn; remixes of commercial releases earn nothing and can be taken down by their rights holders.",
    },
    {
      q: "How long does a remix take?",
      a: "A simple vocal-over-new-beat remix takes minutes once the song is split. A full rework with a new arrangement and a careful mix is a few hours, like any production.",
    },
    {
      q: "Which songs are easiest to remix?",
      a: "Songs with a clear, upfront vocal and a sparse arrangement, at a steady tempo. Live recordings, songs with heavy reverb and songs that change tempo are harder.",
    },
  ],
  tools: ["remix-maker", "stem-splitter", "bpm-key-finder", "mashup-maker"],
  related: ["remix-arrangement-structure", "how-to-remix-legally", "how-to-match-keys"],
  minutes: 7,
  published: "2026-11-20",
  updated: "2026-12-14",
};
