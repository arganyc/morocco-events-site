import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import { business } from "@/content/business";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Contact Morocco Events",
    description:
      "Get in touch with the Morocco Events team for a quick question or to start planning your program.",
    path: "/contact",
  }),
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <PageHero
        eyebrow="Contact"
        title="Talk to our team"
        subtitle="For a detailed program brief, use Request a Proposal instead — it captures everything we need to scope a proposal in one pass."
      />
      <section className="mx-auto grid max-w-content gap-12 px-5 py-14 lg:grid-cols-3 lg:px-8">
        <div className="lg:col-span-2">
          <ContactForm />
        </div>
        <aside className="space-y-4">
          <div className="rounded border border-ink/10 bg-white p-6 text-sm">
            <h3 className="font-display text-base font-semibold text-ink">Email</h3>
            <p className="mt-2 text-ink-soft">{business.email.general}</p>
          </div>
        </aside>
      </section>
    </>
  );
}
