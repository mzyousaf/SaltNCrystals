import type { Metadata } from "next";
import Image from "next/image";
import { PageHead } from "@/components/page-head";
import { QuoteBand } from "@/components/quote-band";
import mountain from "@/images/mountain.webp";

export const metadata: Metadata = {
  title: "About",
  description: "Salt N Crystals is a sole proprietorship in Lahore, Pakistan, sourcing, processing, packaging and supplying Himalayan pink salt.",
  alternates: { canonical: "/about" },
};

const values = [
  ["Quality", "Suitable raw material, proper processing and hygienic handling."],
  ["Integrity", "Transparent dealings and clear records for every transaction."],
  ["Customer focus", "Formats and packs that suit your market."],
  ["Continuous improvement", "Better products and presentation, order after order."],
];

export default function About() {
  return (
    <>
      <PageHead title="A Lahore business built on Himalayan salt">
        Salt N Crystals sources, processes, packs and supplies natural Himalayan pink salt for customers in Pakistan and abroad.
      </PageHead>
      <div className="overflow-hidden bg-linear-to-b from-white to-[#a9d7f9]">
        <Image src={mountain} alt="Mountain of pink salt crystals" preload sizes="100vw" className="max-h-[26rem] w-full object-cover object-top" />
      </div>
      <div className="wrap band grid gap-12 md:grid-cols-2 md:gap-20">
        <section>
          <h2 className="text-4xl">Our vision</h2>
          <p className="mt-4 max-w-[48ch] text-xl">To become a trusted international name in Himalayan pink salt, proudly representing Pakistan’s natural mineral resources.</p>
        </section>
        <section>
          <h2 className="text-4xl">Our mission</h2>
          <p className="mt-4 max-w-[48ch] text-xl">To supply natural salt products through responsible sourcing, suitable processing, professional packaging, quality assurance and long-term business relationships.</p>
        </section>
      </div>
      <section className="bg-sky">
        <div className="wrap band grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="h-section">What we work by</h2>
          <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {values.map(([t, d]) => (
              <div key={t}>
                <dt className="font-display text-2xl font-bold text-navy">{t}</dt>
                <dd className="mt-1">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="wrap pt-[clamp(4rem,9vw,7.5rem)]">
        <h2 className="text-4xl">Business structure</h2>
        <p className="mt-4 max-w-[60ch]">Salt N Crystals is the trading name of a sole proprietorship based in Lahore, Pakistan.</p>
      </section>
      <QuoteBand />
    </>
  );
}
