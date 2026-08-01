import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import PlaceholderNote from "@/components/PlaceholderNote";

export const metadata: Metadata = {
  title: "Cookie Policy",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cookies" }]} />
      <PageHero eyebrow="Legal" title="Cookie Policy" subtitle="Draft — pending legal review before publication." />
      <section className="mx-auto max-w-content space-y-6 px-5 py-14 text-sm text-ink-soft lg:px-8">
        <PlaceholderNote>
          This site ships with no analytics or marketing cookies enabled by default. If you enable GA4, Plausible,
          or any other tracking via the environment variables in .env.example, update this page to describe exactly
          what is set and implement a consent banner appropriate to your target markets (e.g. GDPR-style consent
          for EU visitors) before launch.
        </PlaceholderNote>
        <h2 className="font-display text-lg font-semibold text-ink">Strictly necessary</h2>
        <p>None currently set by default — this site does not use a session cookie for anonymous browsing.</p>
        <h2 className="font-display text-lg font-semibold text-ink">Analytics</h2>
        <p>Only active if NEXT_PUBLIC_GA4_ID or NEXT_PUBLIC_PLAUSIBLE_DOMAIN is configured. See .env.example.</p>
      </section>
    </>
  );
}
