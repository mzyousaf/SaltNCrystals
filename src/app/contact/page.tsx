import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHead } from "@/components/page-head";
import { categories } from "@/lib/categories";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Request a quote from Salt N Crystals. Email ${site.email} or call our Lahore office.`,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHead title="Request a quote">
        Tell us the product, quantity and destination. You can also email or call us directly.
      </PageHead>
      <div className="wrap grid gap-16 pb-20 pt-4 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
        <Suspense fallback={<div className="min-h-[36rem]" />}>
          <EnquiryForm products={categories.map(({ slug, name }) => ({ slug, name }))} />
        </Suspense>
        <address className="space-y-7 self-start not-italic">
          <div>
            <h2 className="text-2xl">Email</h2>
            <a className="link" href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          {["Telephone", "Mobile"].map((label) => (
            <div key={label}>
              <h2 className="text-2xl">{label}</h2>
              {site.phones.filter((p) => p.label === label).map((p) => (
                <p key={p.href}><a className="link" href={p.href}>{p.display}</a></p>
              ))}
            </div>
          ))}
          <div>
            <h2 className="text-2xl">Address</h2>
            <p className="max-w-[24ch]">{site.address}</p>
          </div>
        </address>
      </div>
    </>
  );
}
