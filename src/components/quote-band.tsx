import Link from "next/link";
import { site } from "@/lib/site";

export function QuoteBand({ product }: { product?: string }) {
  return (
    <section className="wrap band flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h2 className="h-section max-w-[18ch]">Tell us what you need and where it’s going</h2>
        <p className="mt-5 max-w-[54ch]">
          Send the product, quantity and destination. We’ll confirm the grade, pack size and availability for your order.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
        <Link href={product ? `/contact?product=${product}` : "/contact"} className="btn">Request a quote</Link>
        <a href={`mailto:${site.email}`} className="link">{site.email}</a>
      </div>
    </section>
  );
}
