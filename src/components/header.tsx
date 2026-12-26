"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import logo from "@/images/logo.png";
import logoWhite from "@/images/logo-white.png";
import { nav } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Contact has its own button in the header.
  const links = nav.filter((n) => n.href !== "/contact").map(({ href, label }) => {
    const active = pathname === href || pathname.startsWith(`${href}/`);
    return (
      <li key={href}>
        <Link
          href={href}
          aria-current={active ? "page" : undefined}
          onClick={() => setOpen(false)}
          className={`block py-4 font-medium text-head underline-offset-8 decoration-orange decoration-2 hover:underline lg:py-2 ${active ? "underline" : ""}`}
        >
          {label}
        </Link>
      </li>
    );
  });

  return (
    <header className="sticky top-0 z-40 bg-page border-b border-line">
      <div className="wrap flex h-16 items-center lg:h-20 justify-between gap-6">
        <Link href="/" aria-label="Salt N Crystals home" onClick={() => setOpen(false)}>
          <Image src={logo} alt="" loading="eager" className="h-12 w-auto dark:hidden lg:h-14" sizes="120px" />
          <Image src={logoWhite} alt="" className="hidden h-12 w-auto dark:block lg:h-14" sizes="120px" />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">{links}</ul>
        </nav>
        <Link href="/contact" className="btn hidden min-h-11! lg:inline-flex">Contact us</Link>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="min-h-11 rounded-[4px] border border-head px-4 font-medium text-head lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-page lg:hidden">
        <ul className="wrap divide-y divide-line py-2 text-xl">{links}</ul>
        <div className="wrap pb-6">
          <Link href="/contact" onClick={() => setOpen(false)} className="btn w-full">Contact us</Link>
        </div>
      </nav>
    </header>
  );
}
