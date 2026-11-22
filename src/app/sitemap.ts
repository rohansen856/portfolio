import type { MetadataRoute } from "next"

import { site } from "@/lib/seo"

/** Single-page site: only real, indexable URLs (no #fragments). */
export default function sitemap(): MetadataRoute.Sitemap {
    return [{ url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }]
}
