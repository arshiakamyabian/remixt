// Crawls the running app from the home page and the sitemap, following every
// internal link, and reports:
//   - links that answer 4xx or 5xx (broken links and 404s), with a page that links there
//   - indexable pages (no noindex) without exactly one <h1>, a title, a meta
//     description or a canonical, and titles or descriptions used by more than one page
//
// Run it against a production build, not `next dev`:
//   npx next build && npx next start -p 3100
//   BASE_URL=http://localhost:3100 node scripts/crawl-links.mjs
//   MAX=800 BASE_URL=… node scripts/crawl-links.mjs     (stop after 800 pages)
//
// Exits 1 if anything is broken.

const BASE = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const MAX = Number(process.env.MAX) || 600;
const origin = new URL(BASE).origin;

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const attr = (html, re) => {
  const m = html.match(re);
  return m ? decode(m[1]) : undefined;
};
const get = (url) =>
  fetch(url, { redirect: "manual", signal: AbortSignal.timeout(30_000), headers: { "user-agent": "Mozilla/5.0 (compatible; remixt-crawl)" } });

// Not followed: API routes, files and the pages behind sign-in (their status is still checked when linked).
const SKIP_FOLLOW = /^\/(api|_next|storage)\/|\.(mp3|wav|png|jpe?g|svg|webp|ico|xml|txt|json|webmanifest)$/;

/** Every internal path a page links to, without hash; query strings kept. */
function links(html) {
  const out = new Set();
  for (const m of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    const href = decode(m[1]);
    if (/^(mailto:|tel:|javascript:|#)/.test(href)) continue;
    let u;
    try {
      u = new URL(href, BASE + "/");
    } catch {
      continue;
    }
    if (u.origin !== origin) continue;
    out.add(u.pathname + u.search);
  }
  return out;
}

const status = new Map(); // path → status
const linkedFrom = new Map(); // path → a page linking to it
const pages = []; // indexable pages: { path, title, description, canonical, h1s }
const queue = ["/"];
const seen = new Set(queue);

// Start from the sitemap too, so pages only it lists are crawled.
try {
  const xml = await (await get(BASE + "/sitemap.xml")).text();
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const u = new URL(m[1]);
    const p = u.pathname + u.search;
    if (!seen.has(p)) {
      seen.add(p);
      queue.push(p);
      linkedFrom.set(p, "sitemap.xml");
    }
  }
} catch (e) {
  console.error("Couldn't read the sitemap:", e.message);
}

let crawled = 0;
while (queue.length && crawled < MAX) {
  const path = queue.shift();
  let res;
  try {
    res = await get(BASE + path);
  } catch (e) {
    status.set(path, `error ${e.message}`);
    continue;
  }
  status.set(path, res.status);
  crawled++;
  // Follow redirects within the site as links.
  if (res.status >= 300 && res.status < 400) {
    const loc = res.headers.get("location");
    if (loc) {
      const u = new URL(loc, BASE + path);
      const p = u.pathname + u.search;
      if (u.origin === origin && !seen.has(p)) {
        seen.add(p);
        queue.push(p);
        linkedFrom.set(p, `${path} (redirect)`);
      }
    }
    continue;
  }
  const type = res.headers.get("content-type") || "";
  if (res.status !== 200 || !type.includes("text/html")) {
    await res.body?.cancel();
    continue;
  }
  const html = await res.text();
  const robots = `${attr(html, /<meta name="robots" content="([^"]*)"/) ?? ""} ${res.headers.get("x-robots-tag") ?? ""}`;
  if (!/noindex/i.test(robots)) {
    pages.push({
      path,
      title: attr(html, /<title>([^<]*)<\/title>/),
      description: attr(html, /<meta name="description" content="([^"]*)"/),
      canonical: attr(html, /<link rel="canonical" href="([^"]*)"/),
      h1s: (html.match(/<h1[\s>]/g) || []).length,
    });
  }
  if (SKIP_FOLLOW.test(path)) continue;
  for (const link of links(html)) {
    if (seen.has(link)) continue;
    seen.add(link);
    linkedFrom.set(link, path);
    if (SKIP_FOLLOW.test(link)) {
      // Check files and API links without crawling them.
      try {
        const r = await fetch(BASE + link, { method: "HEAD", redirect: "manual", signal: AbortSignal.timeout(30_000) });
        status.set(link, r.status);
      } catch (e) {
        status.set(link, `error ${e.message}`);
      }
      continue;
    }
    queue.push(link);
  }
}

const problems = [];
for (const [path, s] of status) {
  if (typeof s !== "number" || s >= 400) problems.push(`BROKEN ${s} ${path}  (linked from ${linkedFrom.get(path) ?? "start"})`);
}
// A page whose canonical names another address (a ?tab= view of a list) is
// a declared duplicate of that address: it's left out of the uniqueness checks.
const own = (p) => !p.canonical || new URL(p.canonical).pathname + new URL(p.canonical).search === p.path;
const dupes = (key) => {
  const by = new Map();
  for (const p of pages.filter(own)) if (p[key]) by.set(p[key], [...(by.get(p[key]) ?? []), p.path]);
  for (const [value, paths] of by) if (paths.length > 1) problems.push(`DUPLICATE ${key} "${value.slice(0, 70)}" on ${paths.join(", ")}`);
};
for (const p of pages) {
  if (!p.title) problems.push(`NO TITLE ${p.path}`);
  if (!p.description) problems.push(`NO DESCRIPTION ${p.path}`);
  if (!p.canonical) problems.push(`NO CANONICAL ${p.path}`);
  if (p.h1s !== 1) problems.push(`${p.h1s} H1s ${p.path}`);
}
dupes("title");
dupes("description");
dupes("canonical");

console.log(`Crawled ${crawled} pages (${status.size} links checked), ${pages.length} indexable.`);
if (queue.length) console.log(`Stopped at MAX=${MAX}; ${queue.length} pages not crawled.`);
for (const p of problems) console.log(p);
console.log(problems.length ? `${problems.length} problem(s).` : "No problems.");
process.exit(problems.length ? 1 : 0);
