import { business } from "@/content/business";

export default function ServiceSchema({ name, description, url }: { name: string; description: string; url: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${business.siteUrl}${url}`,
    provider: {
      "@type": "TravelAgency",
      name: business.shortName,
    },
    areaServed: "Morocco",
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
