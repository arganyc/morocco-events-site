import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import { insightArticles } from "@/content/insights";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Morocco Meeting Planning Guides & Insights",
    description:
      "Planning guides and practical advice for evaluating and booking Morocco meetings, incentives, and group travel.",
    path: "/insights",
  }),
};

export default function InsightsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Insights" }]} />
      <PageHero eyebrow="Insights" title="Planning guides & practical advice" />
      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          {insightArticles.map((a) => (
            <Link key={a.slug} href={`/insights/${a.slug}`} className="rounded border border-ink/10 bg-white p-6 hover:border-terracotta">
              <p className="font-mono text-[11px] uppercase tracking-widest text-terracotta">{a.category}</p>
              <h2 className="mt-2 font-display text-xl font-semibold text-ink">{a.title}</h2>
              <p className="mt-2 text-sm text-ink-soft">{a.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
