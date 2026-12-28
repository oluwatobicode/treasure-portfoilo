import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { navLinks, SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = navLinks.map((link) => link.href);
  const work = projects.map((project) => `/work/${project.slug}`);
  return [...pages, ...work].map((path) => ({ url: new URL(path, SITE_URL).href }));
}
