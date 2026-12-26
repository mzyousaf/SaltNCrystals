import type { Metadata } from "next";
import Image from "next/image";
import { PageHead } from "@/components/page-head";
import { PhotoCredit } from "@/components/photo-credit";
import { QuoteBand } from "@/components/quote-band";
import tunnel from "@/images/tunnel.jpg";
import { pageMeta } from "@/lib/seo";

const tunnelCredit = {
  author: "Shikari7",
  source: "https://commons.wikimedia.org/wiki/File:Khewra_Salt_Mine_-_Crystal_Deposits_on_the_mine_walls.jpg",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
};

export const metadata: Metadata = pageMeta(
  "/about",
  "About us",
  "Salt N Crystals is a sole proprietorship in Lahore, Pakistan, sourcing, processing, packaging and supplying Himalayan pink salt.",
);

const values = [
  ["Quality", "Suitable raw material, proper processing and hygienic handling."],
  ["Integrity", "Transparent dealings and clear records for every transaction."],
  ["Customer focus", "Formats and packs that suit your market."],
  ["Continuous improvement", "Better products and presentation, order after order."],
];

export default function About() {
  return (
    <>
      <PageHead title="About Salt N Crystals">
        Salt N Crystals sources, processes, packs and supplies natural Himalayan pink salt for customers in Pakistan and abroad.
      </PageHead>
      <div className="wrap">
        <Image src={tunnel} alt="Lit walkway through the Khewra salt mine in Punjab, Pakistan" preload placeholder="blur" sizes="(min-width: 1280px) 1184px, 100vw" className="aspect-[16/9] w-full rounded-[4px] object-cover lg:aspect-[21/9]" />
        <p className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 text-sm">
          <span>Khewra salt mine, Punjab, Pakistan</span>
          <PhotoCredit credit={tunnelCredit} />
        </p>
      </div>
      <div className="wrap band grid gap-9 md:grid-cols-2 md:gap-20">
        <section>
          <h2 className="text-2xl">Our vision</h2>
          <p className="mt-4 max-w-[48ch] text-lg lg:text-xl">To become a trusted international name in Himalayan pink salt, proudly representing Pakistan’s natural mineral resources.</p>
        </section>
        <section>
          <h2 className="text-2xl">Our mission</h2>
          <p className="mt-4 max-w-[48ch] text-lg lg:text-xl">To supply natural salt products through responsible sourcing, suitable processing, professional packaging, quality assurance and long-term business relationships.</p>
        </section>
      </div>
      <section className="bg-mist">
        <div className="wrap band grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="h-section">What we work by</h2>
          <dl className="grid gap-x-12 gap-y-6 sm:grid-cols-2">
            {values.map(([t, d]) => (
              <div key={t}>
                <dt className="text-lg font-semibold text-head">{t}</dt>
                <dd className="mt-1">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="wrap pt-[clamp(3rem,9vw,7.5rem)]">
        <h2 className="text-2xl">Business structure</h2>
        <p className="mt-4 max-w-[60ch]">Salt N Crystals is the trading name of a sole proprietorship based in Lahore, Pakistan.</p>
      </section>
      <QuoteBand />
    </>
  );
}
