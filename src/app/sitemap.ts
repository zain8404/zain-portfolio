import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { servicePages } from "@/data/servicePages";

export const dynamic = "force-static";

// Real content-update date; bump when pages actually change (not every build).
const lastContentUpdate = new Date("2026-12-17");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: lastContentUpdate, changeFrequency: "monthly", priority: 1, images: [`${site.url}/zain-ul-aabideen.jpg`] },
    ...servicePages.map((p) => ({ url: `${site.url}/services/${p.slug}`, lastModified: lastContentUpdate, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${site.url}/hire`, lastModified: lastContentUpdate, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/resume`, lastModified: lastContentUpdate, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/privacy`, lastModified: lastContentUpdate, changeFrequency: "yearly", priority: 0.2 },
  ];
}
