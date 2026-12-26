import Image from "next/image";
import Link from "next/link";
import logo from "@/images/logo-white.png";
import { categories } from "@/lib/categories";
import { nav, site } from "@/lib/site";

const a = "inline-block py-2 leading-7 lg:py-1 underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="bg-deep text-[#cdd6e6]">
      <div>
        <div className="wrap grid grid-cols-2 gap-x-6 gap-y-7 pb-8 pt-10 lg:gap-10 lg:pb-12 lg:pt-16 lg:grid-cols-[1.5fr_1fr_1fr_1.5fr]">
          <div className="col-span-2 lg:col-span-1">
            <Image src={logo} alt={site.name} className="h-16 w-auto lg:h-20" sizes="200px" />
            <p className="mt-3 lg:mt-4 lg:max-w-[24ch]">{site.tagline}</p>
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
          <address className="col-span-2 not-italic lg:col-span-1">
            <a className={`${a} font-medium text-white`} href={`mailto:${site.email}`}>{site.email}</a>
            {site.phones.map((p) => (
              <div key={p.href}><a className={a} href={p.href}>{p.display}</a></div>
            ))}
            <p className="mt-2 lg:max-w-[28ch]">{site.address}</p>
          </address>
        </div>
        <p className="wrap border-t border-white/15 py-6 text-sm">© {site.name}, Lahore</p>
      </div>
    </footer>
  );
}
