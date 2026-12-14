import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { ADS_TXT, adsAllowedOnArtist, adsAllowedOnPath, adsAllowedOnRemix } from "../src/lib/adPages";

describe("where ads may load", () => {
  test("the site's own content pages", () => {
    for (const path of ["/", "/about", "/contact", "/tools", "/tools/vocal-remover", "/guides", "/guides/how-to-make-a-remix", "/fa/tools/vocal-remover", "/tools/vocal-remover?x=1"]) {
      assert.equal(adsAllowedOnPath(path), true, path);
    }
  });

  test("never private pages, the Studio, uploads, sign-in, earnings, feeds or the radio", () => {
    for (const path of ["/studio", "/upload", "/library", "/login", "/signup", "/earnings", "/plus", "/dj/crate", "/remixes", "/radio", "/radio/remixt-radio", "/live", "/leaderboard", "/challenges", "/admin", "/notifications", "/tools/a/b"]) {
      assert.equal(adsAllowedOnPath(path), false, path);
    }
  });

  test("a remix page only when public and original or Creative Commons", () => {
    assert.equal(adsAllowedOnRemix({ published: true, sourceType: "original" }), true);
    assert.equal(adsAllowedOnRemix({ published: true, sourceType: "cc" }), true);
    assert.equal(adsAllowedOnRemix({ published: true, sourceType: "commercial" }), false);
    assert.equal(adsAllowedOnRemix({ published: true, sourceType: "unverified" }), false);
    assert.equal(adsAllowedOnRemix({ published: false, sourceType: "original" }), false, "a private remix");
  });

  test("an artist page only when everything public on it is original or Creative Commons", () => {
    assert.equal(adsAllowedOnArtist(["original", "cc"]), true);
    assert.equal(adsAllowedOnArtist(["original", "unverified"]), false);
    assert.equal(adsAllowedOnArtist([]), false, "nothing public: a thin page");
  });

  test("ads.txt is exactly AdSense's line", () => {
    assert.equal(ADS_TXT, "google.com, pub-9115988099392246, DIRECT, f08c47fec0942fa0\n");
  });
});
