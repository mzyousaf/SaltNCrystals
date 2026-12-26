import type { Metadata } from "next";
import { Packs } from "@/components/packs";
import { PageHead } from "@/components/page-head";
import { QuoteBand } from "@/components/quote-band";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/wholesale",
  "Wholesale and export of Himalayan pink salt",
  "Bulk Himalayan pink salt, retail-ready packs, private-label packaging and export coordination from Lahore, Pakistan.",
);

const services = [
  ["Bulk supply", "Pink salt in the grain or piece size you specify, subject to capacity."],
  ["Retail-ready packs", "Salt N Crystals branded pouches and bottles, ready for the shelf."],
  ["Private label", "Your brand on the pack, subject to technical, regulatory and order requirements."],
  ["Custom packaging", "Formats and labels adapted to your market."],
  ["Export coordination", "We work with you on the details your destination needs."],
];

export default function Wholesale() {
  return (
    <>
      <PageHead title="Wholesale and export from Lahore">
        We’re looking for long-term supply relationships with importers, distributors, retailers, food businesses and private-label brands.
      </PageHead>
      <div className="wrap grid items-center gap-10 pb-14 pt-2 lg:pb-24 lg:pt-8 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <dl>
          {services.map(([t, d]) => (
            <div key={t} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[15rem_1fr] sm:gap-6">
              <dt className="text-lg font-semibold leading-snug text-head">{t}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
        <Packs />
      </div>
      <section className="bg-deep text-white">
        <div className="wrap band grid gap-10 lg:grid-cols-2 lg:gap-20">
          <h2 className="h-section max-w-[14ch] text-white">How we approach quality</h2>
          <div className="max-w-[58ch] space-y-5 text-lg lg:text-xl">
            <p>We put consistency first: suitable raw material, appropriate processing, hygienic handling and sound packaging.</p>
            <p>Our approach covers supplier and raw-material checks, product grading and batch identification, with product testing where you or your destination market require it.</p>
            <p>Ingredients, net weight, storage and nutrition details on the label are finalised against the verified specification and your market’s rules.</p>
          </div>
        </div>
      </section>
      <QuoteBand />
    </>
  );
}
