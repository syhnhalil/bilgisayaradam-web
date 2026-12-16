import type { MetadataRoute } from "next";
import { posts } from "@/data/posts";
import { absoluteUrl, siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseDate = new Date(`${siteConfig.lastUpdated}T00:00:00Z`);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteConfig.url, lastModified: baseDate, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/melodify"), lastModified: baseDate, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/blog"), lastModified: baseDate, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/araclar"), lastModified: baseDate, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/hakkimizda"), lastModified: baseDate, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/iletisim"), lastModified: baseDate, changeFrequency: "monthly", priority: 0.7 },
    {
      url: absoluteUrl("/gizlilik-politikasi"),
      lastModified: baseDate,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/matematify-privacy"),
      lastModified: baseDate,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/kullanim-sartlari"),
      lastModified: baseDate,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(`${post.updated ?? post.date}T00:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...postRoutes];
}
