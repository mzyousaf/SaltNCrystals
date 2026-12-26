import type { Metadata } from "next";
import { PageHead } from "@/components/page-head";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/contact",
  "Contact us",
  `Contact Salt N Crystals in Lahore, Pakistan for Himalayan pink salt. Email ${site.email} or call ${site.phones[0].display}.`,
);

export default function Contact() {
  const phones = (label: string) => site.phones.filter((p) => p.label === label);

  return (
    <>
      <PageHead title="Contact us">
        Email or call us with the product, quantity and destination, and we’ll confirm the details for your order.
      </PageHead>
      <address className="wrap pb-14 pt-0 lg:pb-24 lg:pt-4 not-italic">
        <dl className="max-w-4xl border-b border-line text-lg [&>div]:grid [&>div]:gap-0 [&>div]:border-t [&>div]:border-line [&>div]:py-4 sm:[&>div]:py-7 sm:[&>div]:grid-cols-[12rem_1fr] [&_dt]:font-semibold [&_dt]:text-head">
          <div>
            <dt>Email</dt>
            <dd><a className="link inline-block py-2.5 sm:py-0" href={`mailto:${site.email}`}>{site.email}</a></dd>
          </div>
          {["Telephone", "Mobile"].map((label) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className="flex flex-col items-start sm:gap-3">
                {phones(label).map((p) => <a key={p.href} className="link inline-block py-2.5 sm:py-0" href={p.href}>{p.display}</a>)}
              </dd>
            </div>
          ))}
          <div>
            <dt>Address</dt>
            <dd className="pt-1.5 sm:pt-0">{site.address}</dd>
          </div>
        </dl>
      </address>
    </>
  );
}
