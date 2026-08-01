import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import PlaceholderNote from "@/components/PlaceholderNote";
import { business } from "@/content/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: { index: true, follow: true },
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy" }]} />
      <PageHero eyebrow="Legal" title="Privacy Policy" subtitle="Draft — pending legal review before publication." />
      <section className="mx-auto max-w-content space-y-6 px-5 py-14 text-sm text-ink-soft lg:px-8">
        <PlaceholderNote>
          This is a working draft, not a final legal document. Have counsel review it against applicable law in
          every jurisdiction where you collect data (at minimum: your U.S. target markets and Morocco) before
          publishing.
        </PlaceholderNote>
        <p>
          {business.legalName} (doing business as {business.dba}, &quot;we,&quot; &quot;us&quot;) collects information submitted
          through the Request for Proposal form, the contact form, and the newsletter opt-in on {business.domain}.
        </p>
        <h2 className="font-display text-lg font-semibold text-ink">What we collect</h2>
        <p>
          Contact and program details you submit voluntarily (name, company, email, phone, event requirements),
          plus standard technical data (IP address, browser type) and, where analytics are enabled, aggregate usage
          data. [VERIFY analytics provider and configuration before publishing specifics.]
        </p>
        <h2 className="font-display text-lg font-semibold text-ink">How we use it</h2>
        <p>To respond to inquiries, prepare proposals, and — only if you opt in separately — send planning updates.</p>
        <h2 className="font-display text-lg font-semibold text-ink">Retention</h2>
        <p>[VERIFY retention period for RFP/contact submissions before publishing a specific timeframe.]</p>
        <h2 className="font-display text-lg font-semibold text-ink">Third parties</h2>
        <p>
          Submissions may be forwarded to a connected CRM if one is configured (see README.md). We do not sell
          personal information.
        </p>
        <h2 className="font-display text-lg font-semibold text-ink">Contact</h2>
        <p>To request access to or deletion of your data, contact {business.email.general}.</p>
      </section>
    </>
  );
}
