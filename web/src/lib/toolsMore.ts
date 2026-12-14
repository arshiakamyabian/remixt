// The second half of each English tool page: what people use the tool for,
// how to get the cleanest result, what it can't do, and the guides that go
// deeper. Kept apart from lib/tools.ts so the main entries stay readable;
// TOOL_PAGES joins the two. Pure data, like lib/tools.ts.
//
// Everything here must stay true of the app (see the notes at the top of
// lib/tools.ts) and of audio in general: no promises the splitter can't keep.

import type { ToolFaq, ToolSection } from "./tools";

export type ToolMore = { sections: ToolSection[]; faq?: ToolFaq[]; guides: string[] };

export const TOOL_MORE: Record<string, ToolMore> = {
  "vocal-remover": {
    sections: [
      {
        heading: "Four ways people use an instrumental",
        paragraphs: [
          "Cover singers rehearse and perform over the original arrangement instead of a cheap MIDI backing track. Podcasters and video makers get a bed of music with no lyrics competing with their voice. Producers study how a beat was built once the vocal stops masking it. Music teachers play the instrumental in class so students can sing the part themselves.",
        ],
      },
      {
        heading: "Tips for the cleanest instrumental",
        paragraphs: [
          "Start from the best file you have: a WAV, FLAC or 320 kbps MP3 separates noticeably better than a low-bitrate download, because compression smears the high frequencies the model uses to tell a voice from a cymbal. Avoid live recordings with crowd noise when you can; the audience is often classed as vocals.",
          "If a faint vocal remains in loud choruses, lower the Vocals lane to silence rather than deleting it, then cut a little around 2–4 kHz on the Beat lane only in those bars. Export as WAV if you plan to edit the instrumental further, and as MP3 if you only need to play it.",
        ],
      },
      {
        heading: "What the vocal remover can't do",
        paragraphs: [
          "Separation is an estimate, not an undo button. Long reverb tails, doubled vocals panned wide, vocoders and vocal chops used as instruments can leave traces. Songs longer than 15 minutes have to be trimmed first. Removing the voice doesn't change who owns the music: an instrumental of a commercial song is for your own use and stays private on Remixt.",
        ],
      },
    ],
    guides: ["how-to-isolate-vocals", "best-audio-formats-for-stem-splitting", "what-is-ai-stem-separation"],
  },
  "acapella-extractor": {
    sections: [
      {
        heading: "What people make with an acapella",
        paragraphs: [
          "Remixers drop the vocal over a new beat in a different genre. DJs layer it over an instrumental for a live mashup or an intro edit. Vocal coaches and singers study phrasing, breathing and harmonies without the band in the way. Producers chop single words and ad-libs into hooks and fills.",
        ],
      },
      {
        heading: "Tips for a cleaner vocal",
        paragraphs: [
          "Songs with a sparse arrangement give the cleanest acapellas; dense rock mixes with distorted guitars in the same range as the voice leave more bleed. Use the highest-quality source you have. In the Studio, a high-pass filter around 80–100 Hz on the Vocals lane removes kick and bass rumble the model left behind, and a gentle gate between phrases hides faint hi-hats.",
          "When you put the acapella over a new beat, match the tempo first and the key second, and check the vocal's first downbeat lines up with the beat's bar one before you judge how it sounds.",
        ],
      },
      {
        heading: "What the acapella extractor can't do",
        paragraphs: [
          "Backing vocals and harmonies come out together with the lead: the splitter doesn't separate one singer from another. Reverb and delay baked into the original mix stay on the voice. An acapella of a commercial release is for private practice; only acapellas of your own songs or Creative Commons songs can go into a public remix.",
        ],
      },
    ],
    guides: ["how-to-create-an-acapella", "how-to-isolate-vocals", "how-to-remix-legally"],
  },
  "karaoke-maker": {
    sections: [
      {
        heading: "How the karaoke maker works",
        paragraphs: [
          "The song is split in your browser into vocals and music. The karaoke track is the music with the vocal lane muted or turned down, and the lyrics panel looks the song up by name and scrolls synced lines while it plays. Because the split is real rather than a phase trick, the bass and drums keep their weight, so it still sounds like the record.",
        ],
      },
      {
        heading: "Who uses it",
        paragraphs: [
          "People hosting a karaoke night with songs no karaoke catalogue has. Singers learning a song for an audition who want to hear only the band. Language learners who sing along to lyrics in the language they're studying. Choir and school music teachers preparing a backing track in a key that suits the group.",
        ],
      },
      {
        heading: "Tips for a better karaoke track",
        paragraphs: [
          "Leave the original vocal at about 10–20% on the first run-through: it keeps you in time without covering your voice. If the song sits too high or too low, move the key by one or two semitones rather than more; small moves keep the band sounding natural. For a party, export the finished track as an MP3 so it plays anywhere.",
        ],
      },
      {
        heading: "What the karaoke maker can't do",
        paragraphs: [
          "Synced lyrics exist only for songs listed in public lyrics catalogues; rare songs and new releases may have plain lyrics or none. Songs with heavy backing vocals lose them too, since every voice is removed together.",
          "Live recordings are harder: the crowd singing along is a voice too, and some of it stays in the music. The guide on live recordings explains what helps.",
        ],
      },
    ],
    guides: ["how-to-isolate-vocals", "how-to-match-keys", "remove-vocals-from-live-recordings"],
  },
  "stem-splitter": {
    sections: [
      {
        heading: "What stems are good for",
        paragraphs: [
          "Producers load the stems into the Studio or their own DAW to remix and rearrange a track. Mix engineers in training study the balance and processing of a finished record one part at a time. Musicians mute their own instrument and play along. DJs build edits and transitions from the drums and vocals separately.",
        ],
      },
      {
        heading: "Tips for better stems",
        paragraphs: [
          "Feed the splitter a lossless or high-bitrate file: an MP3 below 192 kbps has already thrown away detail the model needs. Split the full mastered song rather than a clip recorded from a speaker. If you plan to mix the stems elsewhere, export each lane as WAV so you don't compress them twice.",
          "When you recombine stems, leave a few decibels of headroom: the parts were pulled from a loud master, and adding EQ boosts on top of them clips quickly.",
        ],
      },
      {
        heading: "What the stem splitter can't do",
        paragraphs: [
          "Four sources come out of the model: vocals, drums, bass and everything else. Guitars, keys, strings and synths share the 'other' (Melody) stem and can't be split from each other. Summing the stems gets you close to the original, but not bit-for-bit identical. A long song takes longer on a phone or an older laptop.",
          "On a phone, songs are sent to the split queue and split on a computer, so they're ready a little later rather than straight away.",
        ],
      },
    ],
    guides: ["what-is-ai-stem-separation", "how-to-use-stems-in-a-daw", "best-audio-formats-for-stem-splitting"],
  },
  "drum-extractor": {
    sections: [
      {
        heading: "How the drum extractor works",
        paragraphs: [
          "The splitter's drum source collects everything percussive — kick, snare, toms, hi-hats, cymbals and most hand percussion — into one stem. The rest of the song goes to the vocals, bass and melody stems, so the drum lane plays the kit on its own, with the room sound it was recorded with.",
        ],
      },
      {
        heading: "Who uses the drum extractor",
        paragraphs: [
          "Drummers transcribe a part by ear, hearing every ghost note that the bass and guitars normally hide. Producers resample a break or a groove as a starting point (for their own private projects, or from Creative Commons songs). Beatmakers study how a famous groove is swung and quantised. DJs use the drum stem for a long, clean intro or outro.",
        ],
      },
      {
        heading: "Tips for a cleaner drum stem",
        paragraphs: [
          "Low toms and kicks can share space with the bass; if the kick sounds thin, lift the drum lane around 50–80 Hz rather than raising the whole volume. A hi-hat that sounds splashy is usually a low-bitrate source, so use the best file you have. For transcription, slow the lane to 70–80% in the Studio: the time-stretch keeps the pitch the same.",
        ],
      },
      {
        heading: "What the drum extractor can't do",
        paragraphs: [
          "The kit comes out as one stem; it isn't split into kick, snare and cymbals. Pitched percussion such as marimba or steel drums may land in the melody stem instead, and some synth bass with a sharp attack can leak in.",
          "Sampling a drum break from a commercial record for a release still needs permission from the rights holders, even once it's separated.",
        ],
      },
    ],
    guides: ["how-to-use-stems-in-a-daw", "how-to-match-bpm", "what-is-ai-stem-separation"],
  },
  "drum-remover": {
    sections: [
      {
        heading: "How the drum remover works",
        paragraphs: [
          "The song is separated into vocals, drums, bass and melody, and the drumless track is everything except the drum stem played back together. Nothing is filtered by frequency, so the bass guitar and the low notes of the piano stay at full strength — which an EQ cut to remove a kick drum would take away.",
        ],
      },
      {
        heading: "Tips for practising along",
        paragraphs: [
          "Keep the drum lane at 10–15% while you learn a song, then mute it once you know the arrangement. Slow the whole song to 80% for difficult fills and bring it back up in 5% steps. Wear closed headphones or play the track through a separate speaker from your monitor so your own kit doesn't drown out the band.",
        ],
      },
      {
        heading: "What the drum remover can't do",
        paragraphs: [
          "Percussion that plays a melody, like a tuned tom pattern or a timpani roll, may be partly left in. Very compressed masters can leave a faint 'pumping' in the other instruments where the drums used to duck them. A drumless track of a commercial song is for your own practice and stays private on Remixt.",
        ],
      },
    ],
    guides: ["how-to-use-stems-in-a-daw", "how-to-match-bpm", "best-audio-formats-for-stem-splitting"],
  },
  "bass-extractor": {
    sections: [
      {
        heading: "How the bass extractor works",
        paragraphs: [
          "Bass gets its own source in the separation model, trained on bass guitars, synth bass and sub-bass. The bass stem holds the low line on its own; the bassless track is the vocals, drums and melody stems played together, with the low end of the kick drum left in.",
        ],
      },
      {
        heading: "Who uses the bass extractor",
        paragraphs: [
          "Bass players learn a line by ear, or play along with the bass muted. Producers check how a reference track's low end sits against the kick before mixing their own. Remixers replace the bass line with a new one in a different style. Students hear how the bass outlines the chords, which is hard to pick out in a full mix.",
        ],
      },
      {
        heading: "Tips for a clear bass line",
        paragraphs: [
          "Listen on headphones or monitors that reach below 60 Hz; on laptop speakers the bass stem can sound almost empty. To hear the notes rather than the rumble, raise the lane's level around 700 Hz–1 kHz where the pluck and fret noise live. Slowing to 75% makes fast lines easier to transcribe.",
        ],
      },
      {
        heading: "What the bass extractor can't do",
        paragraphs: [
          "Low piano notes and the left hand of a synth pad can be counted as bass. A bass doubled by a guitar an octave up is split in two, with the high part in the melody stem.",
          "Very distorted bass, as in some metal and drum and bass, carries a lot of energy in the mid range and can partly end up in the melody stem; turning both lanes up together gets the full sound back.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I export just the bass?",
        a: "Yes. Split the song, open it in the Studio and use Export lane on the Bass lane to save it as an MP3 or WAV.",
      },
    ],
    guides: ["how-to-use-stems-in-a-daw", "what-is-ai-stem-separation", "eq-basics-for-mashups"],
  },
  "mashup-maker": {
    sections: [
      {
        heading: "Who uses the mashup maker",
        paragraphs: [
          "DJs prepare a mashup to play in a set. Producers sketch how a vocal sounds over a new beat before committing to a full remix. Content creators make a short mashup to go with a video. Friends make a song together from each other's tracks and publish it.",
        ],
      },
      {
        heading: "Tips for a mashup that works",
        paragraphs: [
          "Pick songs within about 10 BPM of each other, or one at roughly half or double the other's tempo. Keys next to each other on the Camelot wheel (8A and 9A, or 8A and 8B) sound smooth; if the codes are far apart, move the vocal by a semitone or two rather than the beat. Carve space: cut the beat around 2–4 kHz a little under the vocal, and keep only one bass line playing at a time.",
          "Arrange the mashup in sections of 8 or 16 bars, and bring the vocal in on a bar line. Most clashes are timing problems, not key problems.",
        ],
      },
      {
        heading: "What the mashup maker can't do",
        paragraphs: [
          "Tempo and key matching gets songs close, but songs with a drifting tempo (played live, without a click) can drift apart. Large key changes make voices sound processed. Mashups that use commercial releases are for your own listening and stay private; to publish one, use your own songs or Creative Commons songs.",
        ],
      },
    ],
    faq: [
      {
        q: "How many songs can a mashup use?",
        a: "As many as you like: each song's stems go on their own lanes in the Studio. Most good mashups use two or three — one vocal, one beat, sometimes a third song's melody or bass.",
      },
    ],
    guides: ["how-to-make-a-mashup", "camelot-wheel-explained", "eq-basics-for-mashups"],
  },
  "remix-maker": {
    sections: [
      {
        heading: "Who uses the remix maker",
        paragraphs: [
          "Producers practise remixing on songs they love, privately, before working on their own. Artists remix their own tracks into club, acoustic or lo-fi versions. Bands open their stems to fans as Creative Commons or original uploads, so others can remix them publicly. Remix challenges give a theme and a deadline, which is often the push to finish a track.",
        ],
      },
      {
        heading: "Tips for a better remix",
        paragraphs: [
          "Decide on one idea first — a new tempo, a new genre, or a new chord progression — and build around it. Keep the strongest part of the original (usually the vocal hook) and replace most of the rest. Arrange in 8- and 16-bar sections with a clear intro, build, drop and outro, and leave headroom: aim for peaks around −6 dB before the final export.",
        ],
      },
      {
        heading: "What the remix maker can't do",
        paragraphs: [
          "The Studio is made for remixing stems, not for recording a full band or writing orchestral scores. Remixes made from commercial releases stay private: you can play and download them, but they can't be published, shown in the remixes list or played on the radio.",
        ],
      },
    ],
    guides: ["how-to-make-a-remix", "remix-arrangement-structure", "how-to-remix-legally"],
  },
  "bpm-key-finder": {
    sections: [
      {
        heading: "Who uses the BPM and key finder",
        paragraphs: [
          "DJs tag their library with tempo and key so they can plan harmonic mixes. Producers find a sample's key before writing chords around it. Singers check whether a song's key fits their range before learning it. Remixers check whether a vocal and a beat are close enough to mash up.",
        ],
      },
      {
        heading: "Tips for an accurate reading",
        paragraphs: [
          "Analyse the full song rather than a short intro; intros are often beatless or in a different key. If the BPM reads half or double what you hear (70 instead of 140), both are the same grid: pick the one that matches how you'll count it. For songs that change key, note the key of the chorus, since that's what you'll mix on.",
        ],
      },
      {
        heading: "What the BPM and key finder can't do",
        paragraphs: [
          "Songs with no steady beat (ambient, rubato classical) have no single BPM. Modal music and songs that sit between a major key and its relative minor can read as either; both share a Camelot number, so they mix the same way.",
        ],
      },
    ],
    faq: [
      {
        q: "Why does it show both a key and a Camelot code?",
        a: "The key (like A minor) is what musicians read; the Camelot code (8A) is what DJs use to find compatible songs fast: the same number, or one either side, mixes smoothly.",
      },
    ],
    guides: ["how-to-match-bpm", "camelot-wheel-explained", "how-to-match-keys"],
  },
  "key-tempo-changer": {
    sections: [
      {
        heading: "Who uses the key and tempo changer",
        paragraphs: [
          "A singer moves a song down two semitones to fit their range. A guitarist slows a solo to 70% to learn it, then speeds it back up. A DJ nudges one song's tempo by 3% so it locks with the next. A choir director moves a backing track into a key the whole group can sing.",
        ],
      },
      {
        heading: "Tips for natural-sounding results",
        paragraphs: [
          "Stay within about ±3 semitones and 85–115% speed for results nobody notices. Moving down in key sounds more natural than moving up, because voices pushed up start to sound thin. When you need a big change, split the song first and shift only the instrument lanes, leaving the vocal closer to where it was.",
        ],
      },
      {
        heading: "What the key and tempo changer can't do",
        paragraphs: [
          "Extreme settings (an octave, or half speed) leave audible artefacts on every pitch shifter, this one included. Drums slowed far down lose snap. The change applies to the whole song; to move one part only, use the Studio's per-lane pitch.",
          "It also can't fix a song that was recorded without a click and drifts in tempo: the speed changes by the same percentage everywhere, so the drift stays.",
        ],
      },
    ],
    faq: [
      {
        q: "Will the song stay in time if I only change the key?",
        a: "Yes. Changing the key keeps the length and tempo the same, and changing the tempo keeps the key the same, so you can adjust one without the other.",
      },
    ],
    guides: ["how-to-match-keys", "how-to-match-bpm", "camelot-wheel-explained"],
  },
};
