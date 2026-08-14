import Link from "next/link";
import { serviceCategories, services, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="circuit-bg relative overflow-hidden text-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:py-28">
          <div>
            <p className="text-[11px] tracking-[0.28em] uppercase text-grey-light">Who we are</p>
            <h1 className="mt-4 font-display text-5xl leading-[0.95] font-semibold tracking-tight uppercase sm:text-6xl lg:text-7xl">
              {site.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-grey-light sm:text-base">
              Complete electrical solutions for residential and commercial clients — from wiring and solar to CCTV,
              Wi-Fi, and access control. Premium work with precision and care.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-black uppercase"
              >
                Request a quote
              </Link>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center border border-white px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase"
              >
                Call {site.phone}
              </a>
            </div>
          </div>
          <div className="border border-white/20 p-6 sm:p-8">
            <p className="text-[11px] tracking-[0.22em] uppercase text-grey-light">What we offer</p>
            <ul className="mt-6 space-y-4 text-sm">
              {serviceCategories.map((item) => (
                <li key={item} className="flex items-center justify-between border-b border-white/15 pb-4 last:border-0 last:pb-0">
                  <span className="tracking-[0.12em] uppercase">{item}</span>
                  <span className="text-grey-light">+</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs tracking-[0.16em] uppercase text-grey-light">{site.location}</p>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-4 py-4 text-[11px] tracking-[0.18em] uppercase text-grey-light sm:px-6">
            {serviceCategories.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bg-white">
        <div className="circuit-bg px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 text-right text-[11px] tracking-[0.22em] uppercase text-grey-light">What we offer</p>
            <div className="title-block px-5 py-3 sm:px-8 sm:py-4">
              <h2 className="font-display text-4xl font-semibold tracking-tight uppercase sm:text-6xl">Our Services</h2>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-center text-[11px] tracking-[0.18em] uppercase text-grey">
            Complete electrical &amp; IT solutions — residential — commercial — industrial
          </p>
          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.n} className="border-t border-line pt-4">
                <p className="text-xs tracking-[0.16em] text-grey-light">{service.n}</p>
                <h3 className="mt-2 font-display text-lg font-semibold tracking-wide uppercase">{service.title}</h3>
                <p className="mt-2 text-sm text-grey">{service.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-black bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-grey">IT &amp; computer services</p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight uppercase sm:text-5xl">
              Stronger signal.
              <br />
              Smarter office.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-grey">
              We set up high-speed, wide-range Wi-Fi and LAN systems — office and estate networks, mesh distribution,
              signal planning, and router configuration.
            </p>
          </div>
          <ul className="space-y-0 border border-black">
            {[
              "Office & estate LAN/WAN setup",
              "Wi-Fi distribution & mesh networks",
              "Signal planning & range extension",
              "Router configuration",
            ].map((item) => (
              <li key={item} className="border-b border-black px-5 py-4 text-sm tracking-[0.08em] uppercase last:border-0">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-black text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight uppercase sm:text-4xl">
              Need quality electrical work?
            </h2>
            <p className="mt-3 max-w-xl text-sm text-grey-light">
              From solar installations to rewiring, repairs, CCTV, and networking — Horizon Electrical has you covered.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-black uppercase"
          >
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
