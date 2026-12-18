import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import { destinations } from "@/content/destinations";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Why Morocco for Meetings & Group Travel",
    description:
      "Morocco pairs visually striking destinations with a relatively short flight from the U.S. and a hospitality sector experienced with international groups.",
    path: "/why-morocco",
  }),
};

export default function WhyMoroccoPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Why Morocco" }]} />
      <PageHero
        eyebrow="Why Morocco"
        title="A destination that reads as an experience, not a venue"
        subtitle="Attendees remember a gala under desert stars or a welcome reception in a restored riad far longer than a ballroom."
      />

      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">Access</h2>
            <p className="mt-3 text-ink-soft">
              Casablanca and Marrakech are international gateways. Check current routes and flight times for your
              origin and exact dates.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">Culture & setting</h2>
            <p className="mt-3 text-ink-soft">
              Imperial cities, Atlantic coastline, Atlas Mountains, and Sahara desert sit within a compact travel
              footprint, so a single itinerary can credibly combine city, culture, and landscape without
              days lost to transit.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">Seasons</h2>
            <p className="mt-3 text-ink-soft">
              Timing varies significantly by region — desert, coast, and mountain destinations each have distinct
              seasonal considerations. Confirm current conditions and advisories for your exact dates.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">Trip combinations</h2>
            <p className="mt-3 text-ink-soft">
              Because the Atlas foothills and the Agafay desert are both within reach of Marrakech, many
              programs can combine a city base with a landscape excursion without the multi-day travel a genuine
              Sahara program requires.
            </p>
          </div>
        </div>

        <h2 className="mt-14 font-display text-2xl font-semibold text-ink">Explore by destination</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {destinations.map((d) => (
            <Link
              key={d.slug}
              href={`/destinations/${d.slug}`}
              className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm text-ink hover:border-terracotta hover:text-terracotta"
            >
              {d.name}
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
