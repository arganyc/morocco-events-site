import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import { business } from "@/content/business";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "North American Representation",
    description:
      "U.S. and North American point of contact for Morocco Events, when authorized.",
    path: "/north-america",
  }),
};

export default function NorthAmericaPage() {
  const rep = business.northAmericaRepresentative;

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "North America" }]} />
      <PageHero
        eyebrow="North America"
        title="A direct line into the U.S. market"
        subtitle="No named North American representative is published here."
      />
      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        {rep.authorized ? (
          <div className="rounded border border-ink/10 bg-white p-8">
            <h2 className="font-display text-xl font-semibold text-ink">{rep.name}</h2>
            <p className="mt-1 font-mono text-xs uppercase tracking-widest text-terracotta">{rep.title}</p>
            <p className="mt-4 text-ink-soft">Based in the {rep.region}.</p>
          </div>
        ) : (
          <p className="max-w-2xl text-ink-soft">
            North American planners can use the contact form or request a proposal. A named representative will
            be listed here only if one is confirmed.
          </p>
        )}
      </section>
      <CtaBand />
    </>
  );
}
