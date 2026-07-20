import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { articles } from "@/content/insights";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/solutions", "/industries", "/academy", "/insights", "/careers", "/contact"];

  const entries: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    for (const page of pages) {
      entries.push({
        url: `${SITE_URL}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === "/insights" ? "weekly" : "monthly",
        priority: page === "" ? 1 : 0.8,
      });
    }
    for (const article of articles) {
      entries.push({
        url: `${SITE_URL}/${locale}/insights/${article.slug}`,
        lastModified: new Date(article.date),
        changeFrequency: "yearly",
        priority: 0.6,
      });
    }
  }
  return entries;
}
