import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import PlaceholderNote from "@/components/PlaceholderNote";

export const metadata: Metadata = {
  title: "Sustainability",
  description: "Morocco Events' approach to responsible group travel — specific, verifiable practices only.",
  alternates: { canonical: "/sustainability" },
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
          buyers. Before this page is published with substantive content, confirm the practices below and replace
          each placeholder with what is actually true and documentable.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {[
            "Locally owned hotel, riad, and guide partnerships — list specific properties or a stated percentage.",
            "Artisan cooperative sourcing or excursion partnerships — name the cooperatives.",
            "Water and waste practices at desert camp venues — describe the specific measures in place.",
            "Labor practices with transport and vendor partners — describe verification steps, if any.",
            "Carbon or environmental offsetting — only if a specific, real program exists.",
            "Certifications or third-party sustainability affiliations — list only if currently held and verifiable.",
          ].map((item) => (
            <div key={item} className="rounded border border-ink/10 bg-white p-6">
              <PlaceholderNote>{item}</PlaceholderNote>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
