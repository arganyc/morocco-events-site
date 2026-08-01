import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import PlaceholderNote from "@/components/PlaceholderNote";
import { business } from "@/content/business";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms" }]} />
      <PageHero eyebrow="Legal" title="Terms of Service" subtitle="Draft — pending legal review before publication." />
      <section className="mx-auto max-w-content space-y-6 px-5 py-14 text-sm text-ink-soft lg:px-8">
        <PlaceholderNote>
          This is a placeholder structure, not enforceable legal language. Booking terms, cancellation policy,
          liability limitations, and governing law must be drafted or reviewed by counsel before publication.
        </PlaceholderNote>
        <h2 className="font-display text-lg font-semibold text-ink">Use of this site</h2>
        <p>
          This website is operated by {business.legalName} (DBA {business.dba}). By using it, you agree to these
          terms, which will be finalized before launch.
        </p>
        <h2 className="font-display text-lg font-semibold text-ink">Proposals & bookings</h2>
        <p>[VERIFY: standard proposal validity period, deposit terms, and cancellation policy.]</p>
        <h2 className="font-display text-lg font-semibold text-ink">Liability</h2>
        <p>[VERIFY: liability limitations and insurance-backed terms with counsel before publishing.]</p>
        <h2 className="font-display text-lg font-semibold text-ink">Governing law</h2>
        <p>[VERIFY: governing jurisdiction for contracts with U.S.-based clients.]</p>
      </section>
    </>
  );
}
