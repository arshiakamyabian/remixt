import type { MetadataRoute } from "next";
import { ROBOTS_DISALLOW } from "@/lib/indexing";
import { absoluteUrl } from "@/lib/site";

// Public pages are open to search engines; the API, private and account
// pages, and the bare embed player (which would compete with the remix
// page) are not (lib/indexing.ts).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: [...ROBOTS_DISALLOW] }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
