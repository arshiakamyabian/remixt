import type { MetadataRoute } from "next";
import sql from "@/lib/db";
import { ensureSchema } from "@/lib/schema";
import { coverUrl, ensureRemixStats } from "@/lib/models";
import { absoluteUrl } from "@/lib/site";
import { TOOL_PAGES, toolPath, toolsHubPath } from "@/lib/tools";
import { ensureSourceTypes } from "@/lib/sourceTypeStore";
import { GUIDES, GUIDES_PATH, guidePath } from "@/lib/guides";

// Rebuilt at most once an hour: new remixes and artists show up without
// every crawler visit hitting the database.
export const revalidate = 3600;

/**
 * Only what search engines should find (lib/indexing.ts): the site's own
 * pages — home, About, Contact, the tools, the guides, the policies — and
 * public remixes of original or Creative Commons music, with the artists
 * who made them. Private, account and Persian pages are left out.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.4 },
    // The tool pages answer the searches people make most ("vocal remover"…).
    { url: absoluteUrl(toolsHubPath("en")), changeFrequency: "monthly", priority: 0.8 },
    ...TOOL_PAGES.map((t) => ({ url: absoluteUrl(toolPath(t.slug, "en")), changeFrequency: "monthly" as const, priority: 0.9 })),
    // The guides answer the questions asked before a tool is needed ("how to make a mashup").
    { url: absoluteUrl(GUIDES_PATH), changeFrequency: "monthly", priority: 0.7 },
    ...GUIDES.map((g) => ({
      url: absoluteUrl(guidePath(g.slug)),
      lastModified: new Date(`${g.updated}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/terms"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/takedown"), changeFrequency: "yearly", priority: 0.2 },
  ];

  try {
    await ensureSchema();
    await ensureRemixStats();
    await ensureSourceTypes();
    const [remixes, artists] = await Promise.all([
      // Public remixes of original or Creative Commons music, with something in them.
      sql<{ id: string; updated_at: Date; cover_key: string | null }[]>`
        SELECT id, updated_at, cover_key FROM remixes
        WHERE published AND source_type IN ('original', 'cc')
          AND EXISTS (SELECT 1 FROM remix_lanes WHERE remix_lanes.remix_id = remixes.id)
        ORDER BY updated_at DESC LIMIT 45000
      `,
      // Artists with such a remix, and nothing public that isn't original or Creative Commons.
      sql<{ id: string; updated_at: Date }[]>`
        SELECT users.id, MAX(remixes.updated_at) AS updated_at
        FROM users JOIN remixes ON remixes.owner_id = users.id AND remixes.published AND remixes.source_type IN ('original', 'cc')
        WHERE users.banned_at IS NULL
          AND NOT EXISTS (SELECT 1 FROM tracks t WHERE t.owner_id = users.id AND t.visibility = 'public' AND t.source_type NOT IN ('original', 'cc'))
          AND NOT EXISTS (SELECT 1 FROM remixes r WHERE r.owner_id = users.id AND r.published AND r.source_type NOT IN ('original', 'cc'))
        GROUP BY users.id LIMIT 4000
      `,
    ]);
    for (const r of remixes) {
      const cover = coverUrl(r.id, r.cover_key);
      pages.push({
        url: absoluteUrl(`/remixes/${r.id}`),
        lastModified: r.updated_at,
        changeFrequency: "weekly",
        priority: 0.7,
        images: cover ? [absoluteUrl(cover)] : undefined,
      });
    }
    for (const a of artists) {
      pages.push({ url: absoluteUrl(`/artist/${a.id}`), lastModified: a.updated_at, changeFrequency: "weekly", priority: 0.5 });
    }
  } catch {
    // Database unreachable: still serve the site's own pages.
  }
  return pages;
}
