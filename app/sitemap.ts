import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";


// No lastModified: it was the build time, so every deploy told crawlers all
// pages had changed. Google ignores dates it finds unreliable.
export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
        { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
        { url: `${SITE_URL}/projects`, changeFrequency: "monthly", priority: 0.9 },
        { url: `${SITE_URL}/skills`, changeFrequency: "monthly", priority: 0.7 },
    ];
}
