import Link from "next/link";
import { PageHead } from "@/components/page-head";

export default function NotFound() {
  return (
    <>
      <PageHead title="This page isn’t here">The link may be old or mistyped. All our products are one click away.</PageHead>
      <div className="wrap pb-24"><Link href="/products" className="btn">See products</Link></div>
    </>
  );
}
