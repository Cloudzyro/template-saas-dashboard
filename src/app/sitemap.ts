import type { MetadataRoute } from "next";
import { nav } from "@/data/app";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map((item) => ({ url: `${siteUrl}${item.href}`, changeFrequency: "weekly" as const }));
}
