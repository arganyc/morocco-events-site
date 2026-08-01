import { business } from "@/content/business";

export default function OrganizationSchema() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: business.shortName,
    legalName: business.legalName,
    url: business.siteUrl,
    // [VERIFY] logo path once a real logo asset exists.
    // logo: `${business.siteUrl}/logo.png`,
  };

  if (business.email.general) data.email = business.email.general;
  if (business.offices.length > 0) {
    data.address = business.offices.map((o) => ({
      "@type": "PostalAddress",
      addressLocality: o.city,
      addressCountry: o.country,
    }));
  }

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
