import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import PlaceholderNote from "@/components/PlaceholderNote";
import { business } from "@/content/business";

export const metadata: Metadata = {
  title: "About Morocco Events",
  description: "Morocco Events is the in-country partner for meetings, incentives, conferences, and tailor-made travel across Morocco.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <PageHero
        eyebrow="About"
        title="An in-country partner, not a subcontractor"
        subtitle="Morocco Events (a DBA of Capital Strategy Consulting) designs and operates programs across Morocco directly — one accountable team from first proposal to final invoice."
      />

      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-xl font-semibold text-ink">Our approach</h2>
            <p className="mt-4 text-ink-soft">
              Programs fail when responsibility is split across too many hands — a booking agency here, a ground
              operator there, a production company somewhere else, each with their own margin and their own version
              of what was agreed. We contract directly with hotels, venues, transportation, and production vendors,
              so the person who designed your program is accountable for delivering it.
            </p>
            <p className="mt-4 text-ink-soft">
              That applies whether the program is a 20-person executive retreat or a 400-person association
              congress: one proposal, one point of contact, one team on the ground.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink">Team & leadership</h2>
            <PlaceholderNote>
              Team biographies, leadership photos, and years-in-business figures are pending confirmation — see
              CONTENT_REQUIRED.md. This section will list names, titles, and relevant experience once approved for
              publication.
            </PlaceholderNote>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink">Values</h2>
            <ul className="mt-4 space-y-3 text-ink-soft">
              <li>— Direct accountability: we contract and deliver, not just broker.</li>
              <li>— Transparent scoping: proposals separate what&apos;s included from what&apos;s estimated.</li>
              <li>— Local depth: every recommendation reflects on-the-ground knowledge, not a brochure.</li>
            </ul>
          </div>

          <aside className="rounded border border-ink/10 bg-sand-dim p-6">
            <h3 className="font-display text-base font-semibold text-ink">Company details</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-ink-soft">Legal name</dt>
                <dd className="font-medium text-ink">{business.legalName}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Doing business as</dt>
                <dd className="font-medium text-ink">{business.dba}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Website</dt>
                <dd className="font-medium text-ink">{business.domain}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
