import type { MetadataRoute } from "next";
import { gite } from "@/lib/gite-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = gite.siteUrl;
  const routes = ["", "/gite", "/localisation", "/contact", "/faq", "/mentions-legales"];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1.0 : 0.7,
  }));
}
