import type { Metadata } from "next";

/** The site's public address: used for canonical URLs, Open Graph, structured data, the sitemap and robots.txt. */
export const SITE_URL = "https://portfolio-sharath-byadagodu.vercel.app";

export const SITE_NAME = "Sharath B C Portfolio";

/**
 * Per-page metadata. A page's `openGraph` and `twitter` objects replace the
 * root layout's instead of merging with them, so each page has to carry the
 * full set (url, site name, type) or its link previews lose them and fall
 * back to the home page's X card.
 */
export function pageMetadata({
    title,
    description,
    path,
    socialTitle,
    socialDescription = description,
}: {
    title?: string;
    description: string;
    path: string;
    socialTitle: string;
    socialDescription?: string;
}): Metadata {
    return {
        ...(title ? { title } : {}),
        description,
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            locale: "en_US",
            url: path,
            siteName: SITE_NAME,
            title: socialTitle,
            description: socialDescription,
        },
        twitter: {
            card: "summary_large_image",
            title: socialTitle,
            description: socialDescription,
        },
    };
}
