import Image from "next/image";
import Link from "next/link";
import logo from "@/images/logo-white.png";
import { categories } from "@/lib/categories";
import { nav, site } from "@/lib/site";
import { Swoosh } from "./swoosh";

const a = "inline-block py-1 underline-offset-4 decoration-orange decoration-2 hover:underline";

export function Footer() {
  return (
    <footer className="text-white">
      <Swoosh below="#00205c" />
      <div className="-mt-px bg-navy">
        <div className="wrap grid gap-10 pb-10 pt-6 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.5fr]">
          <div>
            <Image src={logo} alt={site.name} className="h-24 w-auto" sizes="200px" />
            <p className="mt-4 max-w-[24ch]">{site.tagline}</p>
          </div>
          <nav aria-label="Products">
            <ul>
              {categories.map((c) => (
                <li key={c.slug}><Link className={a} href={`/products/${c.slug}`}>{c.name}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <ul>
              {nav.map((n) => (
                <li key={n.href}><Link className={a} href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </nav>
          <address className="not-italic">
            <a className={`${a} font-bold`} href={`mailto:${site.email}`}>{site.email}</a>
            {site.phones.map((p) => (
              <div key={p.href}><a className={a} href={p.href}>{p.display}</a></div>
            ))}
            <p className="mt-2 max-w-[28ch]">{site.address}</p>
          </address>
        </div>
        <p className="wrap pb-8 text-base text-[#b9cbea]">© {site.name}, Lahore</p>
      </div>
    </footer>
  );
}
