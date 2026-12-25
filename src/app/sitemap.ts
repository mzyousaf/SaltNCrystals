import type { MetadataRoute } from "next";
import { categories } from "@/lib/categories";
import { nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", ...nav.map((n) => n.href)].map((p) => ({ url: site.url + p })),
    ...categories.map((c) => ({ url: `${site.url}/products/${c.slug}`, images: [site.url + c.image.src] })),
  ];
}
