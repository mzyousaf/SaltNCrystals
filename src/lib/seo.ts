import type { Metadata } from "next";
import { site } from "@/lib/site";

/** Title, description, canonical link and share tags for one page. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  const images = [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Salt N Crystals logo beside a mountain of pink salt" }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { siteName: site.name, type: "website", locale: "en_US", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

const orgId = `${site.url}/#organization`;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      url: site.url,
      logo: `${site.url}/logo.png`,
      slogan: site.tagline,
      description: site.description,
      email: site.email,
      telephone: site.phones[0].href.slice(4),
      address: {
        "@type": "PostalAddress",
        streetAddress: "543-F Block, Sector-II, DHA XI",
        addressLocality: "Lahore",
        addressCountry: "PK",
      },
      contactPoint: site.phones.map((p) => ({
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: p.href.slice(4),
        email: site.email,
      })),
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, publisher: { "@id": orgId } },
  ],
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name, item: site.url + i.path })),
  };
}
