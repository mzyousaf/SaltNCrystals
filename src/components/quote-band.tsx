import Link from "next/link";
import { site } from "@/lib/site";

export function QuoteBand() {
  return (
    <section className="wrap band flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h2 className="h-section max-w-[18ch]">Tell us what you need</h2>
        <p className="mt-4 max-w-[54ch]">
          Send the product, quantity and destination. We’ll confirm the grade, pack size and availability for your order.
        </p>
      </div>
      <div className="flex w-full flex-col items-center gap-x-6 gap-y-3 sm:w-auto sm:flex-row">
        <Link href="/contact" className="btn w-full sm:w-auto">Contact us</Link>
        <a href={`mailto:${site.email}`} className="link py-2.5">{site.email}</a>
      </div>
    </section>
  );
}
