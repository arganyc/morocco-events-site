import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import { business } from "@/content/business";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "About Morocco Events",
    description:
      "Morocco Events is the in-country partner for meetings, incentives, conferences, and tailor-made travel across Morocco.",
    path: "/about",
  }),
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <PageHero
        eyebrow="About"
        title="An in-country partner for Morocco programs"
        subtitle="Morocco Events (a DBA of Capital Strategy Consulting) designs and coordinates programs across Morocco, from first proposal to final invoice."
      />

      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-xl font-semibold text-ink">Our approach</h2>
            <p className="mt-4 text-ink-soft">
              Programs fail when responsibility is split across too many hands — a booking agency here, a ground
              operator there, a production company somewhere else, each with their own version of what was agreed.
              Our approach is one coordinated program and one point of contact.
            </p>
            <p className="mt-4 text-ink-soft">
              That applies across program types: one proposal and one point of contact.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink">Values</h2>
            <ul className="mt-4 space-y-3 text-ink-soft">
              <li>— Clear accountability: one coordinated program and one point of contact.</li>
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
