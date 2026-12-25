"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import logo from "@/images/logo.png";
import { nav } from "@/lib/site";

// Contact has its own button in the header.
const links = nav.filter((n) => n.href !== "/contact");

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

  const links = nav.map(({ href, label }) => {
    const active = pathname === href || pathname.startsWith(`${href}/`);
    return (
      <li key={href}>
        <Link
          href={href}
          aria-current={active ? "page" : undefined}
          onClick={() => setOpen(false)}
          className={`block py-3 font-medium text-navy underline-offset-8 decoration-orange decoration-2 hover:underline lg:py-2 ${active ? "underline" : ""}`}
        >
          {label}
        </Link>
      </li>
    );
  });

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-line">
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label="Salt N Crystals home" onClick={() => setOpen(false)}>
          <Image src={logo} alt="" preload className="h-14 w-auto" sizes="120px" />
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
          className="min-h-11 rounded-[4px] border border-navy px-4 font-medium text-navy lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="border-t border-line bg-white lg:hidden">
        <ul className="wrap py-4 text-lg">{links}</ul>
        <div className="wrap pb-6">
          <Link href="/contact" onClick={() => setOpen(false)} className="btn w-full">Contact us</Link>
        </div>
      </nav>
    </header>
  );
}
