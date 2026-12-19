import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants";
import { hoppura, philgo, reBling } from "@/data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const domain = SITE_URL.replace(/\/$/, "");
  const now = new Date();

  return [
    {
      url: `${domain}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${domain}/projects`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${domain}${hoppura.path}` },
    { url: `${domain}${philgo.path}` },
    { url: `${domain}${reBling.path}` },
    {
      url: `${domain}/blogs/use-ai-dont-get-used-by-ai`,
      lastModified: "2026-09-25",
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
