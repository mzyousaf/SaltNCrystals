import Image from "next/image";
import Link from "next/link";
import jar from "@/images/jar.webp";
import jarBack from "@/images/jar-back.webp";
import pouch from "@/images/pouch.webp";
import pouchBack from "@/images/pouch-back.webp";

const packs = [
  { name: "400gm zipper pouch", detail: "Resealable pouch for the kitchen and the shelf.", front: pouch, back: pouchBack },
  { name: "200gm bottle", detail: "Glass bottle with a black cap, ready for the table or shelf.", front: jar, back: jarBack },
];

/** The two Salt N Crystals packs, front and back, one card each. */
export function PackCards({ linked = true }: { linked?: boolean }) {
  return (
    <section id="packs" className="wrap scroll-mt-24">
      <h2 className="h-section">Our packs</h2>
      <ul className="mt-6 grid gap-x-6 gap-y-8 md:mt-10 md:grid-cols-2">
        {packs.map((p) => (
          <li key={p.name} className="relative">
            <div className="flex items-end justify-center gap-4 rounded-[4px] bg-mist px-4 py-8 sm:gap-6 md:gap-3 md:py-10 xl:gap-6 xl:py-12">
              {(["front", "back"] as const).map((side) => (
                <Image
                  key={side}
                  src={p[side]}
                  alt={`Salt N Crystals ${p.name}, ${side} of pack`}
                  sizes="(min-width: 1280px) 250px, (min-width: 640px) 210px, 160px"
                  className="h-[min(16rem,67vw)] w-auto sm:h-80 md:h-56 lg:h-80 xl:h-[26rem]"
                />
              ))}
            </div>
            <h3 className="mt-3 text-lg md:mt-4 md:text-xl">
              {linked ? (
                <Link href="/products/edible-salt#packs" className="decoration-orange decoration-2 underline-offset-[6px] after:absolute after:inset-0 hover:underline">
                  {p.name}
                </Link>
              ) : p.name}
            </h3>
            <p className="mt-1 max-w-[46ch]">{p.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
