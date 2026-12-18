import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProgramCard from "@/components/ProgramCard";
import CtaBand from "@/components/CtaBand";
import { programs } from "@/content/programs";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Sample Morocco Event Programs",
    description:
      "Three starting-point programs for executive retreats, incentive trips, and association conferences in Morocco. Every program is fully customized to your group.",
    path: "/programs",
  }),
};

export default function ProgramsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Programs" }]} />
      <PageHero
        eyebrow="Sample Programs"
        title="Three starting points — every program is customized"
        subtitle="These outline the shape of what's possible at each scale. Schedules and figures are illustrative, subject to season, availability, group profile, and final scope."
      />
      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {programs.map((p) => (
            <ProgramCard key={p.slug} program={p} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
