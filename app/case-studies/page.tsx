import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import { caseStudies } from "@/content/case-studies";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Case Studies",
    description:
      "Recent Morocco Events programs — published only with client approval.",
    path: "/case-studies",
  }),
};

/**
 * Reusable case-study data model (for editors/CMS integration):
 *   slug, industry, groupSize, destinations[], objective, servicesDelivered[],
 *   operationalChallenge, solution, result, testimonial { quote, name, title, company },
 *   gallery[] — status must be "published" and client-approved before appearing here.
 */
export default function CaseStudiesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Case Studies" }]} />
      <PageHero
        eyebrow="Case Studies"
        title="Case studies"
        subtitle="Case studies are published only once the client involved has approved the details for public use."
      />
      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        {caseStudies.length === 0 ? (
          <div className="rounded border border-dashed border-ink/20 bg-white p-10 text-center">
            <p className="text-ink-soft">
              No case studies are published yet. To discuss a program, use the{" "}
              <a href="/contact" className="text-terracotta underline">contact form</a> or a{" "}
              <a href="/request-proposal" className="text-terracotta underline">proposal request</a>.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {/* Map published case studies here once caseStudies[] is populated with status: "published" entries. */}
          </div>
        )}
      </section>
      <CtaBand />
    </>
  );
}
