import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { CategoryGrid } from "@/components/category-grid";
import { QuoteBand } from "@/components/quote-band";
import { Swoosh } from "@/components/swoosh";
import mountain from "@/images/mountain.webp";
import pouch from "@/images/pouch.webp";
import jar from "@/images/jar.webp";
import fine from "@/images/grain-fine.jpg";
import crushed from "@/images/grain-crushed.jpg";
import crystals from "@/images/grain-crystals.jpg";

const grains: { name: string; use: string; image: StaticImageData }[] = [
  { name: "Fine", use: "Ground for cooking, table use and retail packs.", image: fine },
  { name: "Crushed", use: "Crushed to the grain size your order calls for.", image: crushed },
  { name: "Whole crystals", use: "Natural pieces for culinary and decorative use.", image: crystals },
];

export default function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[46rem] flex-col overflow-hidden bg-linear-to-b from-[#6cbaf5] via-[#c3e3fb] to-[#eef7fe] lg:min-h-[min(54rem,calc(100dvh-5rem))]">
        <Image
          src={mountain}
          alt=""
          preload
          sizes="(min-width: 768px) 100vw, 220vw"
          className="absolute bottom-0 left-1/2 -z-10 w-[220%] max-w-none -translate-x-[64%] md:left-0 md:w-full md:translate-x-0"
        />
        <div className="wrap pt-12 sm:pt-16 lg:pt-20">
          <h1 className="max-w-[13ch] text-[clamp(2.9rem,6.4vw,5.6rem)] leading-[1.04]">
            Himalayan pink salt, from Pakistan to the world
          </h1>
          <p className="mt-6 max-w-[42ch] text-xl font-medium text-navy sm:text-2xl sm:leading-snug">
            Edible salt, animal licks, home decor, rock and tiles for shops, wholesalers and importers.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="btn">Request a quote</Link>
            <Link href="/products" className="btn bg-white! hover:bg-sky!">See products</Link>
          </div>
        </div>
        <div className="settle pointer-events-none relative z-10 mt-auto flex items-end justify-center gap-3 px-6 pb-9 pt-10 md:absolute md:bottom-14 md:right-[4vw] md:gap-5 md:p-0">
          <Image src={pouch} alt="Salt N Crystals 400gm pink salt pouch" preload sizes="(min-width: 768px) 24vw, 45vw" className="w-[42vw] max-w-[13rem] drop-shadow-[0_10px_10px_rgb(90_30_20/.45)] md:w-[21vw] md:max-w-[21rem]" />
          <Image src={jar} alt="Salt N Crystals 200gm pink salt bottle" preload sizes="(min-width: 768px) 12vw, 22vw" className="w-[21vw] max-w-[6.5rem] drop-shadow-[0_10px_10px_rgb(90_30_20/.45)] md:w-[10.4vw] md:max-w-[10.4rem]" />
        </div>
        <Swoosh className="absolute bottom-[-1px] left-0" />
      </section>

      <section className="wrap band">
        <h2 className="h-section max-w-[20ch]">Five ways we supply pink salt</h2>
        <div className="mt-12"><CategoryGrid /></div>
      </section>

      <section className="bg-salt pt-[clamp(4rem,9vw,7.5rem)]">
        <div className="wrap grid gap-5 pb-12 lg:grid-cols-2 lg:items-end">
          <h2 className="h-section max-w-[16ch]">Pick the grain, then the pack</h2>
          <p className="max-w-[52ch]">
            Edible salt comes fine, crushed or as whole crystals. We pack it in a 400gm zipper pouch, a 200gm bottle, in bulk, or under your own label.
          </p>
        </div>
        <ul className="grid md:grid-cols-3">
          {grains.map((g) => (
            <li key={g.name} className="flex flex-col">
              <Image src={g.image} alt={`${g.name} pink salt, close up`} placeholder="blur" sizes="(min-width: 768px) 34vw, 100vw" className="aspect-[16/9] w-full object-cover md:aspect-[5/4]" />
              <div className="flex-1 bg-white px-[clamp(1.25rem,4vw,3rem)] py-7">
                <h3 className="text-3xl">{g.name}</h3>
                <p className="mt-1">{g.use}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-navy text-white">
        <div className="wrap band grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <h2 className="h-section max-w-[15ch] text-white">Your brand on the pack, or ours</h2>
            <p className="mt-6 max-w-[50ch] text-xl">
              We supply retail-ready Salt N Crystals packs and private-label packaging, and we coordinate export from Lahore.
            </p>
            <Link href="/wholesale" className="btn mt-8">See wholesale and export</Link>
          </div>
          <ul className="self-center text-2xl font-medium">
            {["Importers and distributors", "Food wholesalers and retailers", "Supermarkets and specialty stores", "Food manufacturers and commercial kitchens", "Private-label brands"].map((t) => (
              <li key={t} className="border-b border-white/25 py-3.5 last:border-0">{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <QuoteBand />
    </>
  );
}
