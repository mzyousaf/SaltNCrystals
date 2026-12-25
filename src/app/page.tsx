import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { CategoryGrid } from "@/components/category-grid";
import { Packs } from "@/components/packs";
import { QuoteBand } from "@/components/quote-band";
import hero from "@/images/hero.jpg";
import { organizationJsonLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const homeTitle = `${site.name} | Himalayan pink salt from Pakistan`;

export const metadata: Metadata = {
  ...pageMeta("/", homeTitle, site.description),
  title: { absolute: homeTitle },
};

export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <section className="relative">
        <div className="wrap pb-6 pt-12 lg:absolute lg:inset-x-0 lg:top-[3.4vw] lg:z-10 lg:py-0">
          <h1 className="max-w-[12ch] text-[clamp(2.5rem,4.2vw,6rem)] leading-[1.06]">Himalayan pink salt from Pakistan</h1>
          <Link href="/products" className="btn mt-6 lg:mt-[1.6vw]">View products</Link>
        </div>
        <Image src={hero} alt="Mountain of pink salt crystals under a blue sky" preload sizes="(min-width: 1024px) 100vw, 190vw" className="aspect-[8/5] w-full object-cover object-right lg:aspect-auto" />
      </section>

      <section className="wrap pb-[clamp(4rem,8vw,7rem)] pt-10 lg:pt-14">
        <h2 className="h-section">Our products</h2>
        <div className="mt-10"><CategoryGrid /></div>
      </section>

      <section className="wrap pb-[clamp(4rem,8vw,7rem)] grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="h-section">Retail packs, bulk or your own label</h2>
          <p className="mt-5 max-w-[50ch] text-lg">
            We supply importers, distributors, retailers and food businesses, and coordinate export from Lahore.
          </p>
          <Link href="/wholesale" className="btn mt-8">Wholesale and export</Link>
        </div>
        <Packs />
      </section>

      <div className="border-t border-line"><QuoteBand /></div>
    </>
  );
}
