import Image from "next/image";
import Link from "next/link";
import logo from "@/images/logo-white.png";
import { categories } from "@/lib/categories";
import { nav, site } from "@/lib/site";

const a = "inline-block py-1 underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="bg-navy text-[#cdd6e6]">
      <div>
        <div className="wrap grid gap-10 pb-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.5fr]">
          <div>
            <Image src={logo} alt={site.name} className="h-20 w-auto" sizes="200px" />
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
            <a className={`${a} font-medium text-white`} href={`mailto:${site.email}`}>{site.email}</a>
            {site.phones.map((p) => (
              <div key={p.href}><a className={a} href={p.href}>{p.display}</a></div>
            ))}
            <p className="mt-2 max-w-[28ch]">{site.address}</p>
          </address>
        </div>
        <p className="wrap flex flex-wrap justify-between gap-4 border-t border-white/15 py-6 text-sm">
          <span>© {site.name}, Lahore</span>
          <Link className="underline underline-offset-4 hover:text-white" href="/photo-credits">Photo credits</Link>
        </p>
      </div>
    </footer>
  );
}
