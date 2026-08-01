import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import PlaceholderNote from "@/components/PlaceholderNote";

export const metadata: Metadata = {
  title: "Safety & Risk Management",
  description: "How Morocco Events approaches operational risk, emergency support, and planning documentation for group programs.",
  alternates: { canonical: "/safety-risk-management" },
};

const categories = [
  { title: "Business registration & insurance", note: "[VERIFY] Business registration details and current liability insurance coverage — publish only once documentation is confirmed and available in English." },
  { title: "Transportation standards", note: "[VERIFY] Driver vetting process, vehicle inspection standards, and fleet partner details." },
  { title: "Emergency response", note: "[VERIFY] On-call coverage hours, escalation procedure, and medical response/evacuation partners." },
  { title: "Site inspections", note: "[VERIFY] Standard pre-program site inspection and risk assessment process for programs above a defined group size." },
  { title: "Payment & cancellation terms", note: "[VERIFY] Standard deposit schedule, cancellation windows, and client-funds handling policy." },
  { title: "Data protection", note: "[VERIFY] How attendee data collected via the RFP and registration process is stored, retained, and protected — align with the Privacy Policy." },
];

export default function SafetyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Safety & Risk Management" }]} />
      <PageHero
        eyebrow="Trust & Safety"
        title="Operational reassurance for international buyers"
        subtitle="A U.S. planner needs to verify these details quickly. This page exists so that verification is straightforward once the underlying documentation is confirmed."
      />
      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          {categories.map((c) => (
            <div key={c.title} className="rounded border border-ink/10 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-ink">{c.title}</h3>
              <div className="mt-3">
                <PlaceholderNote>{c.note}</PlaceholderNote>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-ink-soft">
          None of the categories above should be marked complete on the live site until the underlying document or
          policy exists and has been reviewed. See <code>CONTENT_REQUIRED.md</code> for the full checklist.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
