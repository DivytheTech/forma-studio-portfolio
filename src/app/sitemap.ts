import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

// Fixed date so the sitemap can be prerendered (no Date() at request time).
const LAST_UPDATED = "2026-12-19";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/services", "/about", "/contact", "/credits"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path === "/credits" ? 0.3 : 0.8,
  }));

  const projectPages = projects.map((p) => ({
    url: `${site.url}/projects/${p.slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));

  return [...pages, ...projectPages];
}
