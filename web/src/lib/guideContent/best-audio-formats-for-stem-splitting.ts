import type { Guide } from "../guides";

export const bestAudioFormatsForStemSplitting: Guide = {
  slug: "best-audio-formats-for-stem-splitting",
  name: "Best audio formats for splitting",
  title: "Best audio formats for stem splitting",
  description:
    "Which audio files give the cleanest stems: WAV vs FLAC vs MP3, bitrates, sample rates, video rips and how to check a file's real quality before splitting.",
  h1: "The best audio formats for stem splitting",
  lead:
    "The quality of the stems you get depends more on the file you start with than on any setting. A separation model can only work with the detail that's in the audio, and lossy formats throw some of it away. This guide compares the common formats, explains bitrates and sample rates in plain terms, shows how to spot a file that's worse than it claims, and gives a simple rule for choosing what to split.",
  sections: [
    {
      heading: "Lossless vs lossy",
      paragraphs: [
        "Audio files come in two families. Lossless formats — WAV, AIFF, FLAC and ALAC — store every sample of the original recording. WAV and AIFF store it uncompressed; FLAC and ALAC compress it the way a ZIP file does, so the file is smaller but decodes back to exactly the same audio.",
        "Lossy formats — MP3, AAC (including M4A), Ogg Vorbis and Opus — make files much smaller by discarding sound a psychoacoustic model predicts you won't hear. At high bitrates that's a good bet for listening. But a separation model isn't listening the way you do: it uses fine high-frequency detail, transients and stereo information to decide what belongs to which instrument, and those are exactly what lossy encoders simplify first.",
      ],
    },
    {
      heading: "Format by format",
      paragraphs: [
        "WAV and AIFF: the best possible source. Large files (about 10 MB per minute at CD quality), but nothing is lost. FLAC and ALAC: identical quality to WAV in about half the size; ideal if you have them. MP3 at 320 kbps: very good, and in practice close to lossless for separation; most stems from a 320 kbps MP3 are indistinguishable from those from a WAV. MP3 at 192–256 kbps: good, with slightly more bleed in cymbals and sibilance. MP3 at 128 kbps or below: noticeably worse, with smeared hi-hats and a 'watery' quality on vocals.",
        "AAC/M4A at 256 kbps, as sold by major download stores, is roughly as good as a 320 kbps MP3. Opus and Ogg Vorbis are efficient codecs, but the files people have are often low-bitrate streams; at 160 kbps or more they're fine. Remixt's splitter accepts MP3, WAV, M4A, FLAC, OGG, AAC and Opus, up to 15 minutes long.",
      ],
    },
    {
      heading: "Bitrate, sample rate and bit depth",
      paragraphs: [
        "Bitrate, in kilobits per second (kbps), applies to lossy files: it's how much data describes each second of sound. Higher means less discarded. Sample rate, in kilohertz (kHz), is how many times per second the audio is measured: 44.1 kHz for CD and most music, 48 kHz for video. Bit depth, 16 or 24 bits, is how precisely each sample is measured.",
        "For separation, sample rates above 44.1 kHz and bit depths above 16 don't make a meaningful difference: the model works at a fixed internal sample rate and resamples whatever you give it. What matters is that the file hasn't been through a low-bitrate lossy encoder at any point in its life.",
      ],
    },
    {
      heading: "Video rips and re-encodes",
      paragraphs: [
        "Audio ripped from a video site has usually been encoded at least twice: once by the uploader, once by the platform, often at 128 kbps AAC or Opus. Converting that to WAV doesn't help — a WAV of a low-quality source is a large file of low-quality audio. The same applies to MP3s that were converted from other MP3s, or from streaming captures.",
        "If you can get the song from the artist's own download page, a store, or the CD, do. If you're splitting your own music, export straight from your project as WAV.",
      ],
      steps: [
        { name: "Find the original", text: "Prefer the artist's download, a store purchase or your own project export over any rip." },
        { name: "Check the format", text: "WAV, FLAC or ALAC first; MP3 at 320 kbps or AAC at 256 kbps next." },
        { name: "Check the spectrum", text: "If unsure, look at a spectrogram (see below) before you split." },
        { name: "Split once, export WAV", text: "Export stems as WAV if you'll process them further, so you don't add another lossy generation." },
      ],
    },
    {
      heading: "How to spot a fake high-quality file",
      paragraphs: [
        "A file's label isn't proof of its quality. A 320 kbps MP3 made from a 128 kbps MP3 is still a 128 kbps-quality file. The tell-tale sign is in a spectrogram, a picture of frequencies over time that most audio editors can show. Lossy encoders cut off high frequencies: a true 320 kbps MP3 or lossless file usually shows content up to around 19–20 kHz; a 128 kbps source shows a hard, flat ceiling around 16 kHz. If your 'WAV' has a shelf at 16 kHz, it was made from a low-bitrate source.",
        "You can also listen. Cymbals that sound swishy or 'underwater', and 's' sounds with a metallic edge, are signs of low-bitrate encoding. Those same artefacts will appear, often worse, in your separated stems.",
      ],
    },
    {
      heading: "Exporting your stems",
      paragraphs: [
        "Once split, choose the export format by what happens next. If you'll mix, master or send stems to someone, export WAV: every further edit then starts from the best version. If the stem or remix is finished and just needs to play — on a phone, in a playlist, in a video — MP3 is fine and much smaller.",
        "Avoid chains of lossy encodes: splitting an MP3, exporting MP3 stems, mixing them and exporting another MP3 adds three generations of loss. One lossy step at the very end is fine.",
      ],
    },
    {
      heading: "Mono, stereo and old recordings",
      paragraphs: [
        "Stereo files give the model extra information: instruments panned to one side are easier to tell from a centred voice. Mono recordings, common before the late 1960s and in some demos, remove that clue, so separation leans entirely on the sound of each instrument. Expect a little more bleed on mono sources, especially between voice and piano or horns.",
        "Old recordings bring other challenges: tape hiss, which the model may assign to the 'other' stem or spread across all four; vinyl crackle, which often lands in drums; and a narrow frequency range, which makes everything sound more alike. Clean, well-mastered reissues separate better than needle-drops of worn records. If you only have a noisy transfer, gentle noise reduction before splitting can help, but heavy denoising adds its own artefacts, which the model then has to deal with.",
      ],
    },
    {
      heading: "A simple rule",
      paragraphs: [
        "Use the best version you can legitimately get, and don't add encodes along the way. In order of preference: your own project export, a lossless file, a 320 kbps MP3 or 256 kbps AAC from a store, then anything else. If the result disappoints, the source is the first thing to change.",
      ],
    },
    {
      heading: "Common mistakes",
      paragraphs: [
        "Converting a low-quality MP3 to WAV and expecting better stems. Splitting a video rip when the original is available. Trusting the bitrate in a file name. Re-encoding stems as MP3 before further processing. And assuming 'hi-res' 96 kHz files will separate better than CD quality — they won't, and they take longer to load.",
      ],
    },
  ],
  faq: [
    {
      q: "Is FLAC better than WAV for splitting?",
      a: "They give identical results: FLAC is lossless, so it decodes to exactly the same audio as the WAV. FLAC is just smaller.",
    },
    {
      q: "Does converting MP3 to WAV improve quality?",
      a: "No. It makes the file bigger without restoring anything the MP3 encoder discarded. Split the MP3 directly.",
    },
    {
      q: "What's the minimum quality worth splitting?",
      a: "Anything plays, but for usable acapellas aim for 192 kbps MP3 or better. Below 128 kbps, expect noticeably more bleed and artefacts.",
    },
    {
      q: "Can I split a song straight from a streaming service?",
      a: "Streaming apps don't give you the file, and recording their output adds another lossy generation. Use a downloaded file you own, or your own export.",
    },
  ],
  tools: ["stem-splitter", "vocal-remover", "acapella-extractor"],
  related: ["what-is-ai-stem-separation", "how-to-isolate-vocals", "how-to-create-an-acapella"],
  minutes: 6,
  published: "2026-12-14",
  updated: "2026-12-14",
};
