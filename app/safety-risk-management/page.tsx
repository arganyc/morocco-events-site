import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Safety & Risk Management",
    description:
      "What to verify about operational risk, emergency support, and planning documentation before contracting a Morocco group program.",
    path: "/safety-risk-management",
  }),
};

const categories = [
  "Business registration & insurance",
  "Transportation standards",
  "Emergency response",
  "Site inspections",
  "Payment & cancellation terms",
  "Data protection",
];

export default function SafetyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Safety & Risk Management" }]} />
      <PageHero
        eyebrow="Trust & Safety"
        title="Operational reassurance for international buyers"
        subtitle="Specific registration, insurance, transport, emergency, inspection, payment, and data-protection details are not published on this page. Request the documentation you need for your program and review it before contracting."
      />
      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <h2 className="font-display text-2xl font-semibold text-ink">Documentation to request</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {categories.map((title) => (
            <div key={title} className="rounded border border-ink/10 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-ink">{title}</h3>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-ink-soft">
          Do not rely on a general statement for any of these categories. Ask for the current documents and terms
          that would apply to your exact program, dates, and group.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
