import Link from "next/link";
import { Logo } from "@/components/Logo";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <Logo height={72} />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-grey-light">
            Certified electrical and IT services across residential, commercial, and industrial sites in Nigeria.
          </p>
        </div>
        <div>
          <nav aria-label="Footer">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-grey-light">Navigate</p>
          <div className="mt-4 flex flex-col gap-3 text-sm tracking-[0.12em] uppercase">
            {nav.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-grey-light">
                {link.label}
              </Link>
            ))}
          </div>
          </nav>
        </div>
        <div>
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-grey-light">Contact</p>
          <address className="mt-4 space-y-3 text-sm not-italic">
            <p>{site.location}</p>
            <a href={site.phoneHref} className="block hover:text-grey-light">
              {site.phone}
            </a>
            <a href={site.websiteHref} className="block hover:text-grey-light">
              {site.website}
            </a>
            <a href={site.instagramHref} className="block hover:text-grey-light">
              {site.instagram}
            </a>
          </address>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-[11px] tracking-[0.16em] uppercase text-grey-light sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>{site.sectors.join("  ·  ")}</p>
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
