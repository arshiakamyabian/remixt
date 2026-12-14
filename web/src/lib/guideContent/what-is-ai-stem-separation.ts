import type { Guide } from "../guides";

export const whatIsAiStemSeparation: Guide = {
  slug: "what-is-ai-stem-separation",
  name: "What is AI stem separation?",
  title: "AI stem separation explained",
  description:
    "How AI stem separation works: what models like Demucs learn, why they beat phase tricks, what affects quality, and what they still can't separate.",
  h1: "What is AI stem separation, and how does it work?",
  lead:
    "AI stem separation takes a finished, mixed song and estimates its individual parts — usually vocals, drums, bass and everything else — as separate audio files called stems. It's what makes instant acapellas, karaoke tracks and remixes of songs without official stems possible. This guide explains what the models actually do, why they work so much better than older techniques, which factors decide the quality you get, and where the technology still falls short.",
  sections: [
    {
      heading: "The problem it solves",
      paragraphs: [
        "When a song is mixed, every instrument is added together into two channels, left and right. Mathematically, that's like adding numbers: knowing the total, 10, doesn't tell you whether it was 3 + 7 or 5 + 5. Unmixing a song is the same kind of problem, multiplied by millions of samples per minute. There's no exact answer; there's only a best estimate based on what instruments usually sound like.",
        "For decades the estimate was crude. Phase cancellation removes whatever is identical in both channels, which takes out centred vocals but also the kick, snare and bass. Frequency filtering keeps a band of frequencies, which keeps every instrument in that band. Both methods treat the mix as signal, not as music.",
      ],
    },
    {
      heading: "How the models learn",
      paragraphs: [
        "Modern separation models are neural networks trained on songs for which the real stems exist. During training, the model hears the full mix, makes its guess at each stem, and is corrected by comparing its guess with the real stem. After hours of music and millions of corrections, it learns what a voice sounds like as opposed to a synth in the same register, what a snare's attack looks like, and how a bass guitar's harmonics are spread.",
        "Remixt uses Demucs, an open-source model originally published by researchers at Meta AI. Its Hybrid Transformer version (htdemucs) looks at the audio two ways at once: as a waveform, where timing and transients are clear, and as a spectrogram, where pitch and harmonics are clear. A transformer layer lets it relate distant moments in the song — the chorus vocal helps it recognise the same voice in the verse.",
        "The model outputs four sources: vocals, drums, bass and other. 'Other' is everything that isn't the first three: guitars, keys, strings, synths and pads. Remixt shows it as Melody.",
      ],
    },
    {
      heading: "Running it in your browser",
      paragraphs: [
        "Separation used to need a server with a powerful graphics card. Remixt runs the model directly in your browser with ONNX Runtime: on your graphics card through WebGPU when the browser supports it, and on all your processor cores when it doesn't. The model downloads once, about 200 MB, and is cached for next time. Because the work happens on your device, the song you split isn't uploaded to do it.",
        "Speed depends on your hardware. A recent laptop with WebGPU is the fastest; older machines and the processor-only path can take several times longer for the same song. Keep the tab open while it works. Phones can send songs to a split queue, where they're separated on a computer and appear in your library later.",
      ],
      steps: [
        { name: "Load the song", text: "The audio is decoded in your browser and resampled to the model's sample rate." },
        { name: "Process in chunks", text: "The song is cut into overlapping segments of a few seconds, each separated by the model." },
        { name: "Stitch the results", text: "The segments are blended back together across their overlaps so there are no clicks or jumps." },
        { name: "Save the stems", text: "Each of the four sources becomes its own lane, ready to play, mix and export." },
      ],
    },
    {
      heading: "What decides the quality",
      paragraphs: [
        "The source file matters most. Lossy compression at low bitrates throws away high-frequency detail and adds artefacts, and the model can mistake those artefacts for cymbals or breath. A WAV, FLAC or 320 kbps MP3 separates noticeably better than a 128 kbps file or a video rip.",
        "The arrangement matters next. Parts that sound different and sit in different places separate cleanly: a voice over piano, a bass under drums. Parts that resemble each other are harder: a distorted guitar in the voice's range, a synth bass with a percussive attack, a choir pad behind a lead vocal. Effects matter too: reverb and delay printed on the vocal are part of the vocal as far as the model is concerned, and come out with it.",
        "Finally, genre and era. Models learn from the music they were trained on, mostly modern pop, rock and electronic music. They tend to do best on that and somewhat less well on unusual instruments, old mono recordings and heavily lo-fi productions.",
      ],
    },
    {
      heading: "What it still can't do",
      paragraphs: [
        "It can't separate within a category. All voices come out together, so a lead singer can't be pulled from their backing vocalists; all guitars and keys share the 'other' stem. It can't remove a room from a sound: a vocal recorded with one microphone in a room with a piano carries some piano in its own signal. And it can't create information that was never there: a lost high end won't come back.",
        "It also isn't bit-perfect. Adding the four stems together gets very close to the original but not exactly, and each stem can carry faint traces of the others. In a full mix those traces are masked; soloed, you can sometimes hear them.",
      ],
    },
    {
      heading: "Separation and copyright",
      paragraphs: [
        "Separating a song doesn't change who owns it. The vocal stem of a commercial song is still the artist's and label's recording. Using it for private practice is one thing; publishing it, or a remix made from it, needs permission. On Remixt, songs that match a commercial release stay private to their uploader, and only original or Creative Commons music can be published.",
      ],
    },
    {
      heading: "How to judge a separation",
      paragraphs: [
        "Listen to each stem alone, then all four together. Alone, you're listening for bleed (other instruments audible in the stem) and artefacts (a watery or phasey sound, swishy cymbals, a 'lisp' on sibilants). Together, the four should sound almost exactly like the original; if the sum sounds thin or hollow, something has been lost rather than moved.",
        "Then judge the stem in its job. A vocal that will sit over a busy new beat can have more bleed than one used for an exposed acapella intro. A drum stem for transcription only needs to be clear, not pristine. Separation quality is good enough when the result works where you'll use it.",
      ],
    },
    {
      heading: "Common mistakes and misconceptions",
      paragraphs: [
        "Splitting a low-bitrate rip and blaming the model for the result. Judging stems only in solo, where faint bleed sounds worse than it will in a mix. Expecting a lead vocal to come apart from its backing vocals. And the misconceptions: that AI separation 'finds' the original stems hidden in the file — it estimates them; nothing is hidden. That a higher-quality model removes every trace of bleed — the best models still leave some on dense mixes. That separation works the same on every song — it varies a great deal with source quality and arrangement. And that a separated vocal is free to use because it was 'made by AI' — the AI made an estimate of someone else's recording, and the recording's rights still apply.",
      ],
    },
  ],
  faq: [
    {
      q: "Is AI stem separation the same as a vocal remover?",
      a: "A vocal remover is one use of it: separate the song, then keep everything except the vocal. Separation itself produces all the parts at once.",
    },
    {
      q: "Why does my separated vocal sound a bit watery?",
      a: "That 'underwater' quality is a typical separation artefact, usually worst on low-bitrate sources and dense mixes. A better source file helps most; in a mix it's rarely noticeable.",
    },
    {
      q: "Can AI separate more than four stems?",
      a: "Some models separate guitar and piano too, with mixed results. Four sources — vocals, drums, bass and other — is the most reliable split today, and what Remixt uses.",
    },
  ],
  tools: ["stem-splitter", "vocal-remover", "acapella-extractor"],
  related: ["best-audio-formats-for-stem-splitting", "how-to-isolate-vocals", "how-to-use-stems-in-a-daw"],
  minutes: 6,
  published: "2026-12-14",
  updated: "2026-12-14",
};
