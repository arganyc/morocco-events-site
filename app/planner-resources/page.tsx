import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import Accordion from "@/components/Accordion";
import CtaBand from "@/components/CtaBand";
import FAQSchema from "@/components/schema/FAQSchema";
import { faqs } from "@/content/faqs";
import { destinations } from "@/content/destinations";

export const metadata: Metadata = {
  title: "Planner Resources — FAQs, Planning Guide & Destination Comparison",
  description: "Answers to common planner questions, a destination comparison, and downloadable resources for Morocco meetings and group travel.",
  alternates: { canonical: "/planner-resources" },
};

const categories = Array.from(new Set(faqs.map((f) => f.category)));

export default function PlannerResourcesPage() {
  return (
    <>
      <FAQSchema faqs={faqs.map(({ question, answer }) => ({ question, answer }))} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Planner Resources" }]} />
      <PageHero
        eyebrow="Planner Resources"
        title="Everything you need before you submit an RFP"
        subtitle="FAQs, a destination comparison, and planning guides — built for planners evaluating Morocco for the first time."
      />

      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <h2 className="font-display text-2xl font-semibold text-ink">Destination comparison</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-ink/15 text-left text-ink-soft">
                <th className="py-3 pr-4 font-medium">Destination</th>
                <th className="py-3 pr-4 font-medium">Region</th>
                <th className="py-3 pr-4 font-medium">Best for</th>
              </tr>
            </thead>
            <tbody>
              {destinations.map((d) => (
                <tr key={d.slug} className="border-b border-ink/10">
                  <td className="py-3 pr-4 font-medium text-ink">{d.name}</td>
                  <td className="py-3 pr-4 text-ink-soft">{d.region}</td>
                  <td className="py-3 pr-4 text-ink-soft">{d.bestFor.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-14 font-display text-2xl font-semibold text-ink">Frequently asked questions</h2>
        {categories.map((cat) => (
          <div key={cat} className="mt-8">
            <h3 className="font-mono text-xs uppercase tracking-widest text-terracotta">{cat}</h3>
            <div className="mt-3">
              <Accordion items={faqs.filter((f) => f.category === cat)} />
            </div>
          </div>
        ))}

        <h2 className="mt-14 font-display text-2xl font-semibold text-ink">Downloads</h2>
        <p className="mt-3 text-ink-soft">
          A downloadable Morocco planning guide (PDF) is not yet published. Once the content team finalizes it, add
          it to <code>/public/downloads/</code> and link it here — see CONTENT_REQUIRED.md.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
