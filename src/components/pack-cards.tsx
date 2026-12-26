import Image from "next/image";
import Link from "next/link";
import pouch from "@/images/pouch.webp";
import jar from "@/images/jar.webp";

const packs = [
  { image: pouch, name: "400gm zipper pouch", detail: "Resealable pouch for the kitchen and the shelf.", alt: "Salt N Crystals pink salt in a 400gm zipper pouch" },
  { image: jar, name: "200gm bottle", detail: "Glass bottle with a black cap, ready for the table or shelf.", alt: "Salt N Crystals pink salt in a 200gm glass bottle" },
];

/** The two Salt N Crystals retail packs, one card each. */
export function PackCards({ linked = true }: { linked?: boolean }) {
  return (
    <section id="packs" className="wrap scroll-mt-24">
      <h2 className="h-section">Our retail packs</h2>
      <ul className="mt-6 grid grid-cols-2 gap-x-4 md:mt-10 md:gap-x-6">
        {packs.map((p) => (
          <li key={p.name} className="relative">
            <div className="flex justify-center rounded-[4px] bg-mist px-3 py-7 sm:py-12">
              <Image src={p.image} alt={p.alt} sizes="(min-width: 1024px) 280px, (min-width: 640px) 220px, 150px" className="h-52 w-auto max-w-full object-contain sm:h-80 lg:h-[26rem]" />
            </div>
            <h3 className="mt-3 text-lg md:mt-4 md:text-xl">
              {linked ? (
                <Link href="/products/edible-salt#packs" className="decoration-orange decoration-2 underline-offset-[6px] after:absolute after:inset-0 hover:underline">
                  {p.name}
                </Link>
              ) : p.name}
            </h3>
            <p className="mt-1 max-w-[46ch] text-[0.95rem] leading-snug md:text-[1em] md:leading-[inherit]">{p.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
