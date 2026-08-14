import { services, site } from "@/lib/site";

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Electrician", "LocalBusiness"],
    "@id": `${site.websiteHref}/#business`,
    name: site.name,
    legalName: site.name,
    url: site.websiteHref,
    image: `${site.websiteHref}/roof.jpg`,
    logo: `${site.websiteHref}/logo.png`,
    telephone: site.phone,
    description: site.description,
    slogan: site.tagline,
    priceRange: "$$",
    currenciesAccepted: "NGN",
    paymentAccepted: "Cash, Bank Transfer",
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 9.0765,
      longitude: 7.3986,
    },
    areaServed: [
      { "@type": "City", name: "Abuja" },
      { "@type": "AdministrativeArea", name: "Federal Capital Territory" },
      { "@type": "Country", name: "Nigeria" },
    ],
    sameAs: [site.instagramHref],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Electrical and IT services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.copy,
        },
      })),
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.websiteHref}/#website`,
    name: site.name,
    url: site.websiteHref,
    description: site.description,
    inLanguage: "en-NG",
    publisher: { "@id": `${site.websiteHref}/#business` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.websiteHref}${item.path}`,
    })),
  };
}
