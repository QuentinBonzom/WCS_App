import type { MetadataRoute } from "next";
import { indexedLocales, localizedPath } from "@/lib/i18n";
import {
  absoluteUrl,
  pageLastModified,
  postPath,
  seoPagesByLocale,
  type SeoPage,
  type SeoPageKey,
} from "@/lib/seo";
import { getAllPosts } from "@/lib/blog";

/** Absolute URL without a lone trailing slash, to match the rendered canonical tags. */
function loc(path: string) {
  return absoluteUrl(path).replace(/\/$/, "");
}

/** The blog index changes whenever a post is published or updated. */
function latestPostDate(locale: (typeof indexedLocales)[number]) {
  return getAllPosts(locale)
    .map((post) => post.dateModified ?? post.datePublished)
    .sort()
    .at(-1)!;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = indexedLocales.flatMap((locale) =>
    (
      Object.entries(seoPagesByLocale[locale]) as [SeoPageKey, SeoPage][]
    ).map(([key, page]) => ({
      url: loc(localizedPath(page.path, locale)),
      lastModified: new Date(
        key === "blog"
          ? latestPostDate(locale)
          : (page.lastModified ?? pageLastModified[key]),
      ),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      images: page.images?.map((image) => absoluteUrl(image)),
    })),
  );

  const postEntries: MetadataRoute.Sitemap = indexedLocales.flatMap((locale) =>
    getAllPosts(locale).map((post) => {
      const path = postPath(post);
      return {
        url: loc(localizedPath(path, locale)),
        lastModified: new Date(post.dateModified ?? post.datePublished),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      };
    }),
  );

  return [...staticEntries, ...postEntries];
}
