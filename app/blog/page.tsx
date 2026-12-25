import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import { insightArticles } from "@/content/insights";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Blog: Morocco Meetings, Weddings & Events",
    description:
      "Stories and practical notes from the Morocco Events team on meetings, incentives, weddings and tailor-made travel in Morocco.",
    path: "/blog",
  }),
  // /blog lists the same articles as /insights, so point search engines to /insights.
  alternates: { canonical: "/insights" },
};

function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
      <PageHero
        eyebrow="Blog"
        title="Notes on planning events in Morocco"
        subtitle="The same guides and articles we publish as Insights, collected here as a blog — practical advice for evaluating and booking Morocco meetings, incentives, weddings, and group travel."
      />
      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          {insightArticles.map((a) => (
            <Link
              key={a.slug}
              href={`/insights/${a.slug}`}
              className="overflow-hidden rounded border border-ink/10 bg-white hover:border-terracotta"
            >
              {a.heroImage && (
                <Image
                  src={a.heroImage}
                  alt={a.heroAlt || ""}
                  width={1200}
                  height={675}
                  className="h-auto w-full"
                />
              )}
              <div className="p-6">
                <p className="font-mono text-[11px] uppercase tracking-widest text-terracotta">{a.category}</p>
                <h2 className="mt-2 font-display text-xl font-semibold text-ink">{a.title}</h2>
                <p className="mt-2 text-sm text-ink-soft">{a.excerpt}</p>
                <p className="mt-4 text-xs uppercase tracking-widest text-ink-soft">
                  Published <time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
