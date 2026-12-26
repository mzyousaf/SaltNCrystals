import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PackCards } from "@/components/pack-cards";
import { PhotoCredit } from "@/components/photo-credit";
import { categories, getCategory } from "@/lib/categories";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

// Only the slugs below exist; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) return {};
  return pageMeta(`/products/${slug}`, c.seo.title, c.seo.description);
}

export default async function CategoryPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "" },
          { name: "Products", path: "/products" },
          { name: c.name, path: `/products/${c.slug}` },
        ])}
      />
      <div>
        <div className="wrap grid gap-8 pb-8 pt-4 lg:pb-16 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16 lg:pt-12">
          <div>
            <Link href="/products" className="link inline-block py-2.5">All products</Link>
            <h1 className="h-page mt-3 lg:mt-6">{c.name}</h1>
            <p className="mt-4 max-w-[46ch] text-lg lg:mt-6">{c.intro}</p>
            <Link href="/contact" className="btn mt-6 lg:mt-8">Contact us</Link>
          </div>
          <div>
            <Image src={c.image} alt={c.alt} preload placeholder="blur" sizes="(min-width: 1024px) 54vw, 100vw" className="aspect-[6/5] w-full rounded-[4px] object-cover" />
            {c.credit && <p className="mt-2"><PhotoCredit credit={c.credit} /></p>}
          </div>
        </div>
      </div>

      <div className="wrap grid gap-10 pb-14 pt-6 lg:pb-24 lg:pt-8 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <section>
          <h2 className="text-2xl">What you can order</h2>
          <dl className="mt-6">
            {c.options.map((o) => (
              <div key={o.name} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[15rem_1fr] sm:gap-6">
                <dt className="text-lg font-semibold leading-snug text-head">{o.name}</dt>
                <dd>{o.detail}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="self-start rounded-[4px] bg-mist p-6 sm:p-8">
          <h2 className="text-xl">Include in your enquiry</h2>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 marker:text-orange">
            {c.enquiry.map((e) => <li key={e}>{e}</li>)}
          </ul>
          <p className="mt-5">We’ll confirm the specification and availability before you order.</p>
        </section>
      </div>

      {c.slug === "edible-salt" && <div className="pb-14 lg:pb-20"><PackCards linked={false} /></div>}

      <nav aria-label="Other products" className="wrap pb-14 lg:pb-20">
        <h2 className="text-xl">Other products</h2>
        <ul className="mt-3 grid grid-cols-2 gap-x-6 sm:flex sm:flex-wrap sm:gap-x-9">
          {categories.filter((o) => o.slug !== c.slug).map((o) => (
            <li key={o.slug}><Link href={`/products/${o.slug}`} className="link inline-block py-2.5">{o.name}</Link></li>
          ))}
        </ul>
      </nav>
    </>
  );
}
