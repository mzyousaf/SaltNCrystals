import type { Metadata } from "next";
import Image from "next/image";
import { PageHead } from "@/components/page-head";
import { QuoteBand } from "@/components/quote-band";
import pouch from "@/images/pouch.webp";
import jar from "@/images/jar.webp";

export const metadata: Metadata = {
  title: "Wholesale and export",
  description: "Bulk Himalayan pink salt, retail-ready packs, private-label packaging and export coordination from Lahore, Pakistan.",
  alternates: { canonical: "/wholesale" },
};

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
      <div className="wrap grid items-center gap-14 pb-24 pt-8 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <dl>
          {services.map(([t, d]) => (
            <div key={t} className="grid gap-1 border-t border-[#c9d9ec] py-6 sm:grid-cols-[15rem_1fr] sm:gap-6">
              <dt className="font-display text-2xl font-bold leading-tight text-navy">{t}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
        <div className="flex items-end justify-center gap-4 rounded-lg bg-linear-to-b from-[#8fcbf8] to-salt px-8 pb-10 pt-14">
          <Image src={pouch} alt="Salt N Crystals 400gm zipper pouch" sizes="260px" className="w-[56%] max-w-64 drop-shadow-[0_14px_12px_rgb(90_30_20/.35)]" />
          <Image src={jar} alt="Salt N Crystals 200gm bottle" sizes="130px" className="w-[28%] max-w-32 drop-shadow-[0_14px_12px_rgb(90_30_20/.35)]" />
        </div>
      </div>
      <section className="bg-navy text-white">
        <div className="wrap band grid gap-10 lg:grid-cols-2 lg:gap-20">
          <h2 className="h-section max-w-[14ch] text-white">How we approach quality</h2>
          <div className="max-w-[58ch] space-y-5 text-xl">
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
