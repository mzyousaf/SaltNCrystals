import type { Metadata } from "next";
import { CategoryGrid } from "@/components/category-grid";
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
      <div className="wrap pb-8 pt-4"><CategoryGrid as="h2" /></div>
      <QuoteBand />
    </>
  );
}
