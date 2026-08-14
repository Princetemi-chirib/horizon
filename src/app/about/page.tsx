import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, breadcrumbJsonLd } from "@/components/JsonLd";
import { Logo } from "@/components/Logo";
import { SiteImage } from "@/components/SiteImage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — Electricians in FCT Abuja",
  description:
    "Learn about Horizon Electrical Global Ltd., a certified electrical and IT contractor serving residential, commercial, and industrial clients across Nigeria from FCT Abuja.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${site.name}`,
    description:
      "Certified electrical and IT services company in FCT Abuja, Nigeria — solar, CCTV, networking, and wiring.",
    url: "/about",
  },
};

const pillars = [
  {
    title: "Our Mission",
    copy: "To deliver safe, reliable, and innovative electrical and IT solutions that empower every client.",
  },
  {
    title: "Our Promise",
    copy: "Professional workmanship, transparent pricing, and a guaranteed finish every single time.",
  },
  {
    title: "Coverage",
    copy: "Residential, commercial, and industrial clients across Nigeria.",
  },
  {
    title: "Expertise",
    copy: "Electrical, solar, CCTV, networking, alarms, access control & AV systems.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <div className="lg:grid lg:min-h-[calc(100vh-4.5rem)] lg:grid-cols-2">
        <section className="relative flex min-h-[420px] flex-col justify-between overflow-hidden px-4 py-12 text-white sm:px-8 lg:min-h-full lg:px-12 lg:py-16">
          <SiteImage src="/plant.jpg" alt="Electrical plant serving industrial power infrastructure" sizes="50vw" />
          <div className="absolute inset-0 bg-black/72" />
          <div className="relative z-10">
            <Logo height={88} />
            <p className="mt-16 text-[11px] tracking-[0.28em] uppercase text-grey-light">Who we are</p>
            <div className="title-block mt-4 px-5 py-3 sm:px-8 sm:py-4">
              <h1 className="font-display text-4xl font-semibold tracking-tight uppercase sm:text-6xl">About Us</h1>
            </div>
          </div>
          <div className="relative z-10 mt-16 space-y-1 text-[11px] tracking-[0.18em] uppercase text-grey-light">
            <p>Est. {site.location}</p>
            <a href={site.phoneHref}>{site.phone}</a>
          </div>
        </section>

        <section className="bg-white px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
          <p className="text-[11px] tracking-[0.22em] uppercase text-grey">{site.name}</p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight uppercase sm:text-5xl">
            {site.tagline}
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-grey sm:text-base">
            We are a certified electrical and IT services company delivering expert solutions across residential,
            commercial, and industrial sectors. Built on a foundation of quality, precision, and reliability, we handle
            every project with the same level of dedication, from a single light fitting to a full solar or security
            system installation.
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="border-l border-black pl-4">
                <h3 className="font-display text-lg font-semibold tracking-wide uppercase">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-grey">{pillar.copy}</p>
              </article>
            ))}
          </div>
          <Link
            href="/contact"
            className="mt-12 inline-flex bg-black px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase"
          >
            Work with us
          </Link>
        </section>
      </div>

      <section className="grid md:grid-cols-2">
        <div className="relative min-h-[260px] md:min-h-[380px]">
          <SiteImage src="/roof.jpg" alt="Solar panel installation on a residential roof" sizes="50vw" />
        </div>
        <div className="relative min-h-[260px] md:min-h-[380px]">
          <SiteImage src="/electrician.jpg" alt="Horizon electrician completing on-site electrical work" sizes="50vw" />
        </div>
      </section>
    </>
  );
}
