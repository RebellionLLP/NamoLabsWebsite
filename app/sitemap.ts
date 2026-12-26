import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

// Date each page's content last changed. Update it when you edit the page:
// Google ignores lastmod when it does not match real changes.
const pages: [path: string, lastModified: string][] = [
  ["/", "2026-12-26"],
  ["/about", "2026-12-26"],
  ["/services", "2026-12-26"],
  ["/products", "2026-12-26"],
  ["/research", "2026-12-26"],
  ["/careers", "2026-12-26"],
  ["/contact", "2026-12-26"],
  ["/privacy", "2026-07-23"],
  ["/terms", "2026-07-23"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, lastModified]) => ({ url: absoluteUrl(path), lastModified }));
}
