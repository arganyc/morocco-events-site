import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import DestinationCard from "@/components/DestinationCard";
import CtaBand from "@/components/CtaBand";
import { destinations } from "@/content/destinations";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Morocco Destinations, Cities & Regions",
    description:
      "Marrakech, Casablanca, Rabat, Fez, Tangier, Essaouira, Agadir, the Atlas Mountains, Agafay, and the Sahara — every region Morocco Events operates in directly.",
    path: "/destinations",
  }),
};

export default function DestinationsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Destinations" }]} />
      <PageHero
        eyebrow="Destinations"
        title="Ten regions, one operating partner"
        subtitle="From imperial cities to the desert, every destination below is planned and operated directly by our Morocco-based team."
      />
      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d) => (
            <DestinationCard key={d.slug} destination={d} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
