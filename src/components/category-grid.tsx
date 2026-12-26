import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/categories";

// Edible salt leads; the other four fill the space beside and below it.
const cell = [
  "col-span-2 md:col-span-7 md:row-span-2",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
];
const frame = ["aspect-[5/4] md:aspect-auto md:min-h-0 md:flex-1", "aspect-square md:aspect-[16/10]", "aspect-square md:aspect-[16/10]", "aspect-square md:aspect-[16/11]", "aspect-square md:aspect-auto md:min-h-0 md:flex-1"];

export function CategoryGrid({ as: H = "h3" }: { as?: "h2" | "h3" }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-12 md:gap-x-6 md:gap-y-10">
      {categories.map((c, i) => (
        <li key={c.slug} className={`relative flex flex-col ${cell[i]}`}>
          <div className={`relative w-full overflow-hidden rounded-[4px] bg-mist ${frame[i]}`}>
            <Image
              src={c.image}
              alt={c.alt}
              fill
              placeholder="blur"
              sizes={`(min-width: 1280px) 720px, (min-width: 768px) 58vw, ${i ? 50 : 100}vw`}
              className="object-cover"
            />
          </div>
          <H className="mt-3 text-lg md:mt-4 md:text-xl">
            <Link href={`/products/${c.slug}`} className="decoration-orange decoration-2 underline-offset-[6px] after:absolute after:inset-0 hover:underline">
              {c.name}
            </Link>
          </H>
          <p className={`mt-1 max-w-[46ch] ${i ? "text-[0.95rem] leading-snug md:text-[1em] md:leading-[inherit]" : ""}`}>{c.summary}</p>
        </li>
      ))}
    </ul>
  );
}
