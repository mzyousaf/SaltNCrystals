import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { Packs } from "@/components/packs";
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
        <div className="wrap grid gap-10 pb-16 pt-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16 lg:pt-12">
          <div>
            <Link href="/products" className="link">All products</Link>
            <h1 className="h-page mt-6">{c.name}</h1>
            <p className="mt-6 max-w-[46ch] text-lg">{c.intro}</p>
            <Link href="/contact" className="btn mt-8">Contact us</Link>
          </div>
          <div>
            <Image src={c.image} alt={c.alt} preload placeholder="blur" sizes="(min-width: 1024px) 54vw, 100vw" className="aspect-[6/5] w-full rounded-[4px] object-cover" />
            {c.credit && <p className="mt-2"><PhotoCredit credit={c.credit} /></p>}
          </div>
        </div>
      </div>

      <div className="wrap grid gap-14 pb-24 pt-8 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <section>
          <h2 className="text-2xl">What you can order</h2>
          <dl className="mt-6">
            {c.options.map((o) => (
              <div key={o.name} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[15rem_1fr] sm:gap-6">
                <dt className="text-lg font-semibold leading-snug text-navy">{o.name}</dt>
                <dd>{o.detail}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="self-start rounded-[4px] bg-mist p-8">
          <h2 className="text-xl">Include in your enquiry</h2>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 marker:text-orange">
            {c.enquiry.map((e) => <li key={e}>{e}</li>)}
          </ul>
          <p className="mt-5">We’ll confirm the specification and availability before you order.</p>
        </section>
      </div>

      {c.slug === "edible-salt" && <div className="wrap pb-20"><Packs /></div>}

      <nav aria-label="Other products" className="wrap pb-20">
        <h2 className="text-xl">Other products</h2>
        <ul className="mt-4 flex flex-wrap gap-x-9 gap-y-3">
          {categories.filter((o) => o.slug !== c.slug).map((o) => (
            <li key={o.slug}><Link href={`/products/${o.slug}`} className="link">{o.name}</Link></li>
          ))}
        </ul>
      </nav>
    </>
  );
}
