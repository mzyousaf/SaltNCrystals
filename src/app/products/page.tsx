import type { Metadata } from "next";
import { CategoryGrid } from "@/components/category-grid";
import { PackCards } from "@/components/pack-cards";
import { PageHead } from "@/components/page-head";
import { QuoteBand } from "@/components/quote-band";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/products",
  "Himalayan pink salt products",
  "Edible salt, animal licking salt, home decor items, solid salt rock and salt tiles from Salt N Crystals, Lahore.",
);

export default function Products() {
  return (
    <>
      <PageHead title="Pink salt products">
        Everything we supply starts as natural Himalayan pink salt. Grades, sizes and packs are confirmed for each order.
      </PageHead>
      <PackCards />
      <section className="wrap pb-8 pt-[clamp(3rem,8vw,7rem)]">
        <h2 className="h-section">All pink salt products</h2>
        <div className="mt-6 md:mt-10"><CategoryGrid /></div>
      </section>
      <QuoteBand />
    </>
  );
}
