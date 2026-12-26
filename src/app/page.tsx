import type { Metadata } from "next";
import { getImageProps } from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { CategoryGrid } from "@/components/category-grid";
import { PackCards } from "@/components/pack-cards";
import { QuoteBand } from "@/components/quote-band";
import hero from "@/images/hero.jpg";
import heroTall from "@/images/hero-tall.jpg";
import { organizationJsonLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const homeTitle = `${site.name} | Himalayan pink salt from Pakistan`;

export const metadata: Metadata = {
  ...pageMeta("/", homeTitle, site.description),
  title: { absolute: homeTitle },
};

// Wide picture on large screens, tall one with more sky on phones and tablets.
// The browser downloads only the one it needs.
const alt = "Mountain of pink salt crystals under a blue sky";
const wide = (src: typeof hero) => getImageProps({ alt, src, sizes: "100vw" }).props;
const tall = (src: typeof hero) =>
  getImageProps({ alt, src, sizes: "(min-width: 640px) 120vw, 100vw", loading: "eager", fetchPriority: "high" }).props;
const large = "(min-width: 1024px)";

export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <section className="relative">
        <div className="wrap absolute inset-x-0 top-8 z-10 lg:top-[3.4vw]">
          <h1 className="max-w-[12ch] text-[clamp(2rem,10.25vw,2.5rem)] lg:text-[clamp(2.5rem,4.2vw,6rem)] leading-[1.06]">Himalayan pink salt from Pakistan</h1>
          <Link href="/products" className="btn mt-5 lg:mt-[1.6vw]">View products</Link>
        </div>
        <picture>
          <source media={large} srcSet={wide(hero).srcSet} sizes="100vw" />
          <img {...tall(heroTall)} alt={alt} className="aspect-[1500/2045] w-full object-cover object-bottom sm:aspect-square md:aspect-[6/5] lg:aspect-[3200/1145]" />
        </picture>
      </section>

      <div className="pt-6 lg:pt-14"><PackCards /></div>

      <section className="wrap band">
        <h2 className="h-section">Our products</h2>
        <div className="mt-6 md:mt-10"><CategoryGrid /></div>
      </section>

      <section className="bg-mist">
        <div className="wrap band grid gap-5 lg:grid-cols-2 lg:gap-20">
          <h2 className="h-section max-w-[16ch]">Bulk supply or your own label</h2>
          <div>
            <p className="max-w-[50ch] text-lg">
              We supply importers, distributors, retailers and food businesses, and coordinate export from Lahore.
            </p>
            <Link href="/wholesale" className="btn mt-6 lg:mt-8">Wholesale and export</Link>
          </div>
        </div>
      </section>

      <QuoteBand />
    </>
  );
}
