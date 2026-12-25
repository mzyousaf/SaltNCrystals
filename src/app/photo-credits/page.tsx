import type { Metadata } from "next";
import { PageHead } from "@/components/page-head";
import { photoCredits } from "@/lib/site";

export const metadata: Metadata = { title: "Photo credits", robots: { index: false } };

export default function PhotoCredits() {
  return (
    <>
      <PageHead title="Photo credits">
        These photographs are used under Creative Commons licences and have been cropped, resized, enlarged or colour-adjusted. The adapted versions are shared under the same licences. They illustrate each type of product.
      </PageHead>
      <ul className="wrap pb-24">
        {photoCredits.map((c) => (
          <li key={c.source} className="border-t border-line py-4">
            <a className="link" href={c.source}>{c.subject}</a> by {c.author},{" "}
            <a className="link" href={c.licenseUrl} rel="license">{c.license}</a>
          </li>
        ))}
      </ul>
    </>
  );
}
