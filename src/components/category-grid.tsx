import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/categories";

// Edible salt leads; the other four fill the space beside and below it.
const cell = [
  "md:col-span-7 md:row-span-2",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
];
const frame = ["aspect-square md:aspect-auto md:min-h-0 md:flex-1", "aspect-[16/10]", "aspect-[16/10]", "aspect-[16/11]", "aspect-[16/11] md:aspect-auto md:min-h-0 md:flex-1"];

export function CategoryGrid({ as: H = "h3" }: { as?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-x-6 gap-y-11 md:grid-cols-12">
      {categories.map((c, i) => (
        <li key={c.slug} className={`relative flex flex-col ${cell[i]}`}>
          <div className={`relative w-full overflow-hidden rounded-lg bg-sky ${frame[i]}`}>
            <Image
              src={c.image}
              alt={c.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 1280px) 720px, (min-width: 768px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          <H className="mt-4 text-3xl">
            <Link href={`/products/${c.slug}`} className="decoration-orange decoration-[3px] underline-offset-[6px] after:absolute after:inset-0 hover:underline">
              {c.name}
            </Link>
          </H>
          <p className="mt-1 max-w-[46ch]">{c.summary}</p>
        </li>
      ))}
    </ul>
  );
}
