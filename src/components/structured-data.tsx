import { insurance, services, site } from "@/content/site";

/**
 * LocalBusiness schema so the business, service area, and service list are
 * machine-readable for search and map results.
 */
export function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: site.name,
    description: `Sewer and drain contractor for New York City buildings, co-ops, and property managers. ${insurance.heading}`,
    url: site.url,
    telephone: site.phone.display,
    email: site.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "New York",
      addressRegion: "NY",
      addressCountry: "US",
    },
    areaServed: site.boroughs.map((borough) => ({
      "@type": "AdministrativeArea",
      name: `${borough}, New York`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Sewer & drain services",
      itemListElement: services.items.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.title },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
