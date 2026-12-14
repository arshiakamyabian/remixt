import { test } from "node:test";
import assert from "node:assert/strict";
import { isNoindexPath, noindexHeaderSources, ROBOTS_DISALLOW, sitemapAllows } from "../src/lib/indexing.ts";

test("private pages are noindex, with everything under them", () => {
  for (const p of ["/login", "/signup", "/studio", "/studio/abc", "/library", "/upload", "/earnings", "/plus", "/dj/crate", "/fa", "/fa/tools/x"]) {
    assert.equal(isNoindexPath(p), true, p);
  }
  for (const p of ["/", "/about", "/tools/vocal-remover", "/guides/x", "/dj", "/loginx", "/remixes/abc"]) {
    assert.equal(isNoindexPath(p), false, p);
  }
  assert.equal(isNoindexPath("/studio?x=1"), true);
});

test("header rules cover each root and its children", () => {
  const s = noindexHeaderSources();
  assert.ok(s.includes("/studio") && s.includes("/studio/:rest*"));
  assert.ok(s.includes("/fa/:rest*"));
});

test("robots.txt keeps private routes out", () => {
  for (const p of ["/api/", "/admin", "/studio", "/library", "/upload", "/login", "/signup"]) {
    assert.ok((ROBOTS_DISALLOW as readonly string[]).includes(p), p);
  }
  assert.ok(!(ROBOTS_DISALLOW as readonly string[]).includes("/tools"));
});

test("the sitemap takes only content pages", () => {
  for (const p of ["/", "/about", "/contact", "/tools", "/tools/key-finder", "/guides", "/guides/x", "/privacy", "/terms", "/takedown", "/remixes/abc"]) {
    assert.equal(sitemapAllows(p), true, p);
  }
  for (const p of ["/studio", "/fa/tools/x", "/tags/house", "/radio", "/login", "/tools/a/b"]) {
    assert.equal(sitemapAllows(p), false, p);
  }
});
