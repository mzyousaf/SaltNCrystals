import type { MetadataRoute } from "next";
import { categories } from "@/lib/categories";
import { nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...nav.map((n) => n.href), ...categories.map((c) => `/products/${c.slug}`)].map((p) => ({ url: site.url + p }));
}
