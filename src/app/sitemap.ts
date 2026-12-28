import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { isSample } from "@/data/reviews";
import { navLinks, SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Leave the Reviews page out while it only has sample cards
  const pages = navLinks
    .map((link) => link.href)
    .filter((href) => !isSample || href !== "/reviews");
  const work = projects.map((project) => `/work/${project.slug}`);
  return [...pages, ...work].map((path) => ({ url: new URL(path, SITE_URL).href }));
}
