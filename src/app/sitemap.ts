import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: site.websiteHref, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site.websiteHref}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.websiteHref}/contact`, lastModified, changeFrequency: "monthly", priority: 0.9 },
  ];
}
