// The guides (/guides/<slug>): how-to articles for the questions people ask
// before they need a tool — "how to make a remix", "how to match keys". Each
// answers its own question in full (no keyword-swapped twins), shows how to
// do it with Remixt's real tools, and links to them.
//
// Everything said here must stay true of the app, like lib/tools.ts: the
// splitter (vocals, drums, bass, melody; in the browser), the Studio (lanes,
// clips, tempo and key matching, pitch in semitones, effects, Export lane as
// MP3 or WAV from the lane's start, publishing), the DJ decks (sync, key
// match, Camelot codes, stem kills, Auto-mix, set recording) and the BPM and
// key finder. Pure data, so tests/guides.test.ts can check it.

import { howToMakeARemix } from "./guideContent/how-to-make-a-remix";
import { howToIsolateVocals } from "./guideContent/how-to-isolate-vocals";
import { howToCreateAnAcapella } from "./guideContent/how-to-create-an-acapella";
import { howToDjWithStems } from "./guideContent/how-to-dj-with-stems";
import { howToMatchBpm } from "./guideContent/how-to-match-bpm";
import { howToMatchKeys } from "./guideContent/how-to-match-keys";
import { howToMakeAMashup } from "./guideContent/how-to-make-a-mashup";
import { howToUseStemsInADaw } from "./guideContent/how-to-use-stems-in-a-daw";
import { whatIsAiStemSeparation } from "./guideContent/what-is-ai-stem-separation";
import { bestAudioFormatsForStemSplitting } from "./guideContent/best-audio-formats-for-stem-splitting";
import { camelotWheelExplained } from "./guideContent/camelot-wheel-explained";
import { removeVocalsFromLiveRecordings } from "./guideContent/remove-vocals-from-live-recordings";
import { howToRemixLegally } from "./guideContent/how-to-remix-legally";
import { eqBasicsForMashups } from "./guideContent/eq-basics-for-mashups";
import { remixArrangementStructure } from "./guideContent/remix-arrangement-structure";
import { djTransitionsWithStems } from "./guideContent/dj-transitions-with-stems";

export type GuideStep = { name: string; text: string };
export type GuideSection = { heading: string; paragraphs: string[]; steps?: GuideStep[] };

export type Guide = {
  slug: string;
  /** Short name: cards, breadcrumbs, the footer. */
  name: string;
  /** The tab title; the layout adds " · Remixt", so it stays ≤ 51 characters. */
  title: string;
  /** The search snippet: 70–160 characters. */
  description: string;
  h1: string;
  /** The answer in a paragraph: what the rest of the page explains. */
  lead: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
  /** The tool pages that do what the guide explains (slugs in lib/tools.ts), the main one first. */
  tools: string[];
  /** Other guides to read next. */
  related: string[];
  /** Minutes to read, shown on the card. */
  minutes: number;
  /** When it was first published (YYYY-MM-DD), for Article datePublished. */
  published: string;
  /** When the text last changed (YYYY-MM-DD), for Article dateModified. */
  updated: string;
};

// Each guide is its own file in guideContent/; this is their order on /guides.
export const GUIDES: Guide[] = [
  howToMakeARemix,
  howToIsolateVocals,
  howToCreateAnAcapella,
  howToDjWithStems,
  howToMatchBpm,
  howToMatchKeys,
  howToMakeAMashup,
  howToUseStemsInADaw,
  whatIsAiStemSeparation,
  bestAudioFormatsForStemSplitting,
  camelotWheelExplained,
  removeVocalsFromLiveRecordings,
  howToRemixLegally,
  eqBasicsForMashups,
  remixArrangementStructure,
  djTransitionsWithStems,
];

export function guide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export const GUIDES_PATH = "/guides";

export function guidePath(slug: string): string {
  return `${GUIDES_PATH}/${slug}`;
}

/** The guides that explain a tool page's job, for "Learn more" on that page. */
export function guidesForTool(slug: string): Guide[] {
  return GUIDES.filter((g) => g.tools.includes(slug));
}
