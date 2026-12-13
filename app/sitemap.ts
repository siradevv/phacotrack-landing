import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/links";

export const dynamic = "force-static";

// Fixed per-page dates so a deploy doesn't tell crawlers "everything changed
// today" — bump the matching date when a page's content changes.
const HOME_LAST_MODIFIED = new Date("2026-12-13");
const PRIVACY_LAST_MODIFIED = new Date("2026-11-16");
const TERMS_LAST_MODIFIED = new Date("2026-11-16");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: HOME_LAST_MODIFIED, changeFrequency: "monthly", priority: 1.0 },
    { url: `${SITE_URL}/privacy`, lastModified: PRIVACY_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: TERMS_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
  ];
}
