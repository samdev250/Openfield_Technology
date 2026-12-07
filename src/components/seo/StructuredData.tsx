import { BRAND_CONFIG } from "@/lib/brand";
import { getSiteUrl } from "@/lib/env";

export function StructuredData() {
  const siteUrl = getSiteUrl().replace(/\/$/, "");

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND_CONFIG.companyName,
    alternateName: BRAND_CONFIG.publicBrand,
    url: siteUrl,
    slogan: BRAND_CONFIG.tagline,
    description:
      "Technology engineering, artificial intelligence, digital transformation, IT infrastructure & cybersecurity, emerging technology R&D, and technology education company headquartered in Rwanda.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "RW",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND_CONFIG.companyName,
    url: siteUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
    </>
  );
}
