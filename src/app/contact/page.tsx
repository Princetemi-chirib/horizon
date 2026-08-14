import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd, breadcrumbJsonLd } from "@/components/JsonLd";
import { SiteImage } from "@/components/SiteImage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us — Request a Quote in Abuja",
  description: `Call ${site.phone} or request a quote from ${site.name} for electrical, solar, CCTV, and IT services in ${site.location}.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact ${site.name}`,
    description: `Request a quote or call ${site.phone} for electrical and IT work in Abuja.`,
    url: "/contact",
  },
};

const terms = [
  { title: "Quotations", copy: "Valid for 14 days. Prices exclude VAT." },
  { title: "Payment", copy: "A deposit is required before work begins. Late payments incur a 5% weekly fee." },
  { title: "Warranty", copy: "6–12 months on electrical and solar installations. 30-day limited support for IT and networking." },
  { title: "Cancellations", copy: "Less than 48 hours’ notice incurs a 20% fee." },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0">
          <SiteImage src="/powerlines.jpg" alt="Electrical transmission lines serving the power grid" sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-[11px] tracking-[0.28em] uppercase text-grey-light">Get in touch</p>
          <div className="title-block mt-4 px-5 py-3 sm:px-8 sm:py-4">
            <h1 className="font-display text-4xl font-semibold tracking-tight uppercase sm:text-6xl">Contact Us</h1>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2">
        <div>
          <div className="relative mb-8 aspect-[16/9] overflow-hidden border border-black">
            <SiteImage src="/roof.jpg" alt="Solar installation in progress" sizes="50vw" />
          </div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-grey">{site.name}</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight uppercase sm:text-4xl">
            Tell us what needs power.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-grey">
            Use the form for planned work. For urgent faults, call the line below — we serve residential, commercial,
            and industrial clients from {site.location}.
          </p>
          <dl className="mt-10 space-y-6 border-t border-black pt-8">
            <div>
              <dt className="text-[11px] tracking-[0.2em] uppercase text-grey">Phone</dt>
              <dd className="mt-2 text-lg">
                <a href={site.phoneHref}>{site.phone}</a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.2em] uppercase text-grey">Location</dt>
              <dd className="mt-2 text-lg">{site.location}</dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.2em] uppercase text-grey">Website</dt>
              <dd className="mt-2">
                <a href={site.websiteHref}>{site.website}</a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.2em] uppercase text-grey">Instagram</dt>
              <dd className="mt-2">
                <a href={site.instagramHref}>{site.instagram}</a>
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </section>

      <section className="border-t border-black bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <p className="text-[11px] tracking-[0.22em] uppercase text-grey">Working terms</p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {terms.map((term) => (
              <article key={term.title} className="border-t border-black pt-4">
                <h3 className="font-display text-lg font-semibold tracking-wide uppercase">{term.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-grey">{term.copy}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-xs text-grey">
            These terms operate under the laws of the Federal Republic of Nigeria.
          </p>
        </div>
      </section>
    </>
  );
}
