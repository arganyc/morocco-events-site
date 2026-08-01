import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import PlaceholderNote from "@/components/PlaceholderNote";
import { business } from "@/content/business";

export const metadata: Metadata = {
  title: "North American Representation",
  description: "U.S. and North American point of contact for Morocco Events, when authorized.",
  alternates: { canonical: "/north-america" },
};

export default function NorthAmericaPage() {
  const rep = business.northAmericaRepresentative;

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "North America" }]} />
      <PageHero
        eyebrow="North America"
        title="A direct line into the U.S. market"
        subtitle="This page only displays a named representative once a representation agreement is signed and the details below are confirmed."
      />
      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        {rep.authorized ? (
          <div className="rounded border border-ink/10 bg-white p-8">
            <h2 className="font-display text-xl font-semibold text-ink">{rep.name}</h2>
            <p className="mt-1 font-mono text-xs uppercase tracking-widest text-terracotta">{rep.title}</p>
            <p className="mt-4 text-ink-soft">Based in the {rep.region}.</p>
          </div>
        ) : (
          <PlaceholderNote>
            North American representation is not yet authorized for publication. Populate
            `business.northAmericaRepresentative` in content/business.ts (name, title, email, phone) and set
            `authorized: true` once the representation agreement is finalized — this page will update
            automatically.
          </PlaceholderNote>
        )}
      </section>
      <CtaBand />
    </>
  );
}
