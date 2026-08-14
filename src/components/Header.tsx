"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { nav, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-black text-white">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo height={56} />

        <nav className="hidden items-center gap-8 text-xs font-medium tracking-[0.18em] uppercase md:flex" aria-label="Primary">
          {nav.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-grey-light">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="hidden border border-white px-4 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase sm:inline-flex"
          >
            {site.phone}
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-white/40 md:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex w-5 flex-col gap-1.5">
              <span className={`h-px w-full bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`h-px w-full bg-white transition ${open ? "opacity-0" : ""}`} />
              <span className={`h-px w-full bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-white/15 px-4 py-4 md:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-1">
            {nav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-3 text-sm tracking-[0.18em] uppercase"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a href={site.phoneHref} className="py-3 text-sm tracking-[0.12em] text-grey-light">
              {site.phone}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
