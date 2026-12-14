import { describe, test } from "node:test";
import assert from "node:assert/strict";
import {
  acceptedCcLicense,
  decideUploadSource,
  isPublishable,
  mostRestrictive,
  trackVisibility,
  type FingerprintOutcome,
} from "../src/lib/sourceType";
import { identifyClip, parseAcrcloud, parseAudd, readOutcome, signOutcome } from "../src/lib/fingerprint";

const clip = new Uint8Array(4000);
const match: FingerprintOutcome = { result: "match", match: { title: "Song", artist: "Band", label: "Label", score: 95 } };

describe("an upload's source type", () => {
  test("a match with a commercial release is commercial, ticked box or not", () => {
    assert.equal(decideUploadSource(match, true), "commercial");
    assert.equal(decideUploadSource(match, false), "commercial");
  });

  test("no match is original only with the rights statement", () => {
    assert.equal(decideUploadSource({ result: "none" }, true), "original");
    assert.equal(decideUploadSource({ result: "none" }, false), "commercial");
  });

  test("no answer, or no check at all, is commercial — never fails open", () => {
    assert.equal(decideUploadSource({ result: "unavailable", reason: "down" }, true), "commercial");
    assert.equal(decideUploadSource(null, true), "commercial");
  });

  test("with no API key the fingerprint check says unavailable, and the song is commercial", async () => {
    const saved = { ...process.env };
    delete process.env.FINGERPRINT_API_KEY;
    delete process.env.FINGERPRINT_API_SECRET;
    delete process.env.FINGERPRINT_HOST;
    delete process.env.FINGERPRINT_PROVIDER;
    const warn = console.warn;
    console.warn = () => {};
    let called = false;
    try {
      const outcome = await identifyClip(clip, "audio/wav", {
        acrcloud: async () => ((called = true), { result: "none" }),
        audd: async () => ((called = true), { result: "none" }),
      });
      assert.equal(outcome.result, "unavailable");
      assert.equal(called, false, "no provider is asked without a key");
      assert.equal(decideUploadSource(outcome, true), "commercial");
    } finally {
      console.warn = warn;
      Object.assign(process.env, saved);
    }
  });

  test("a provider that throws is unavailable, not a pass", async () => {
    const saved = { ...process.env };
    Object.assign(process.env, { FINGERPRINT_PROVIDER: "audd", FINGERPRINT_API_KEY: "k" });
    const warn = console.warn;
    console.warn = () => {};
    try {
      const outcome = await identifyClip(clip, "audio/wav", {
        acrcloud: async () => ({ result: "none" }),
        audd: async () => {
          throw new Error("timeout");
        },
      });
      assert.equal(outcome.result, "unavailable");
    } finally {
      console.warn = warn;
      process.env = saved;
    }
  });

  test("the providers' answers are read right", () => {
    assert.deepEqual(parseAcrcloud({ status: { code: 1001 } }), { result: "none" });
    assert.equal(parseAcrcloud({ status: { code: 3001, msg: "Missing key" } }).result, "unavailable");
    assert.equal(parseAcrcloud(null).result, "unavailable");
    const found = parseAcrcloud({ status: { code: 0 }, metadata: { music: [{ title: "T", artists: [{ name: "A" }, { name: "B" }], label: "L", score: 90 }] } });
    assert.deepEqual(found, { result: "match", match: { title: "T", artist: "A, B", label: "L", score: 90 } });
    assert.deepEqual(parseAcrcloud({ status: { code: 0 }, metadata: { music: [{ title: "T", score: 40 }] } }), { result: "none" }, "a weak match isn't one");
    assert.deepEqual(parseAudd({ status: "success", result: null }), { result: "none" });
    assert.equal(parseAudd({ status: "success", result: { title: "T", artist: "A" } }).result, "match");
    assert.equal(parseAudd({ status: "error", error: { error_message: "bad token" } }).result, "unavailable");
  });

  test("the signed note only vouches for its own person and song", async () => {
    const hash = "a".repeat(64);
    const note = await signOutcome({ userId: "u1", songHash: hash }, { result: "none" });
    assert.deepEqual(await readOutcome(note, { userId: "u1", songHash: hash }), { result: "none" });
    assert.equal(await readOutcome(note, { userId: "u2", songHash: hash }), null, "someone else's note");
    assert.equal(await readOutcome(note, { userId: "u1", songHash: "b".repeat(64) }), null, "another song's note");
    assert.equal(await readOutcome(note.slice(0, -2) + "xx", { userId: "u1", songHash: hash }), null, "a forged note");
    assert.equal(await readOutcome(undefined, { userId: "u1", songHash: hash }), null);
  });
});

describe("a remix inherits the most restrictive song", () => {
  test("any commercial song makes it commercial", () => {
    assert.equal(mostRestrictive(["original", "cc", "commercial"]), "commercial");
  });
  test("unverified beats cc and original", () => {
    assert.equal(mostRestrictive(["original", "unverified", "cc"]), "unverified");
  });
  test("cc and original together are cc", () => {
    assert.equal(mostRestrictive(["original", "cc"]), "cc");
    assert.equal(mostRestrictive(["original", "original"]), "original");
  });
  test("nothing known, or an unknown value, is unverified", () => {
    assert.equal(mostRestrictive([]), "unverified");
    assert.equal(mostRestrictive(["original", null]), "unverified");
  });
});

describe("publishing rules", () => {
  test("only original and cc can be public", () => {
    assert.equal(isPublishable("original"), true);
    assert.equal(isPublishable("cc"), true);
    assert.equal(isPublishable("commercial"), false);
    assert.equal(isPublishable("unverified"), false);
    assert.equal(isPublishable(null), false);
  });
  test("a new song is public only when it may be and its owner wants it", () => {
    assert.equal(trackVisibility("original", false), "public");
    assert.equal(trackVisibility("original", true), "private");
    assert.equal(trackVisibility("commercial", false), "private");
    assert.equal(trackVisibility("unverified", false), "private");
  });
});

describe("Creative Commons licenses", () => {
  test("CC BY and CC0 are accepted", () => {
    assert.equal(acceptedCcLicense("https://creativecommons.org/licenses/by/4.0/")?.id, "CC BY");
    assert.equal(acceptedCcLicense("http://creativecommons.org/licenses/by/3.0/us/")?.id, "CC BY");
    assert.equal(acceptedCcLicense("https://creativecommons.org/publicdomain/zero/1.0/")?.id, "CC0");
  });
  test("NonCommercial, NoDerivatives, ShareAlike and Sampling are refused", () => {
    for (const url of [
      "https://creativecommons.org/licenses/by-nc/4.0/",
      "https://creativecommons.org/licenses/by-nd/4.0/",
      "https://creativecommons.org/licenses/by-nc-sa/3.0/",
      "https://creativecommons.org/licenses/by-sa/4.0/",
      "http://creativecommons.org/licenses/sampling+/1.0/",
      "https://example.com/licenses/by/4.0/",
      "not a url",
      null,
    ]) {
      assert.equal(acceptedCcLicense(url), null, String(url));
    }
  });
});

describe("ccMixter import", () => {
  test("only song page links are read", async () => {
    const { ccMixterId } = await import("../src/lib/ccImport");
    assert.equal(ccMixterId("https://ccmixter.org/files/JeffSpeed68/71569"), "71569");
    assert.equal(ccMixterId("http://www.ccmixter.org/files/a/12/"), "12");
    assert.equal(ccMixterId("https://ccmixter.org/people/JeffSpeed68"), null);
    assert.equal(ccMixterId("https://evil.example/files/a/1"), null);
  });

  test("a CC BY upload is read with its credit; NC and missing MP3 are refused", async () => {
    const { readCcMixter, CcImportError } = await import("../src/lib/ccImport");
    const base = {
      upload_name: "3 Kings",
      user_name: "JeffSpeed68",
      license_url: "http://creativecommons.org/licenses/by/3.0/",
      file_page_url: "https://ccmixter.org/files/JeffSpeed68/71569",
      files: [{ download_url: "https://ccmixter.org/content/x.mp3", file_format_info: { "format-name": "audio-mp3-mp3" }, file_rawsize: 3_000_000 }],
    };
    const { song } = readCcMixter(base);
    assert.deepEqual(song, {
      title: "3 Kings",
      artist: "JeffSpeed68",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      sourceUrl: "https://ccmixter.org/files/JeffSpeed68/71569",
    });
    assert.throws(() => readCcMixter({ ...base, license_url: "http://creativecommons.org/licenses/by-nc/3.0/" }), CcImportError);
    assert.throws(() => readCcMixter({ ...base, files: [] }), CcImportError);
    assert.throws(() => readCcMixter(undefined), CcImportError);
  });

  test("the license note only vouches for its own person and file", async () => {
    const { signCcNote, readCcNote } = await import("../src/lib/ccImport");
    const song = { title: "T", artist: "A", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", sourceUrl: "https://ccmixter.org/files/a/1" };
    const hash = "c".repeat(64);
    const note = await signCcNote("u1", hash, song);
    assert.deepEqual(await readCcNote(note, "u1", hash), song);
    assert.equal(await readCcNote(note, "u2", hash), null);
    assert.equal(await readCcNote(note, "u1", "d".repeat(64)), null);
    assert.equal(await readCcNote(note, "u1", null), null);
  });
});

describe("repeat infringers", () => {
  test("three takedowns make a repeat infringer", async () => {
    const { isRepeatInfringer, REPEAT_INFRINGER_STRIKES } = await import("../src/lib/sourceType");
    assert.equal(REPEAT_INFRINGER_STRIKES, 3);
    assert.equal(isRepeatInfringer(2), false);
    assert.equal(isRepeatInfringer(3), true);
  });
});
