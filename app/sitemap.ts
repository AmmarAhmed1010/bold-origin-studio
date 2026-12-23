import type { MetadataRoute } from "next";
import { projects } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  return ["", "/work", "/services", "/studio", "/contact", ...projects.map(({ slug }) => "/work/" + slug)].map((path) => ({ url: base + path }));
}
