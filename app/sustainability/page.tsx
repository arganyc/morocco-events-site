import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Sustainability",
    description:
      "Morocco Events' approach to responsible group travel — specific, verifiable practices only.",
    path: "/sustainability",
  }),
};

export default function SustainabilityPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Sustainability" }]} />
      <PageHero
        eyebrow="Sustainability"
        title="Responsible group travel in Morocco"
        subtitle="This page intentionally avoids generic sustainability language until it can be backed by specific, verifiable practices."
      />
      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <p className="max-w-2xl text-ink-soft">
          Sustainability claims are among the most scrutinized statements a travel company can make, and vague
          language (&quot;eco-friendly,&quot; &quot;sustainable travel&quot;) without specifics reads as greenwashing to sophisticated
          buyers. No specific sustainability practices, partnerships, offsets, or certifications are claimed on
          this page. If responsible-travel requirements matter to your program, include them in your RFP so they
          can be checked against the exact properties and suppliers proposed.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
