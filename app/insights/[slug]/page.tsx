import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";
import { insightArticles, getInsightBySlug } from "@/content/insights";
import { business } from "@/content/business";

export function generateStaticParams() {
  return insightArticles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getInsightBySlug(params.slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: { type: "article", publishedTime: article.publishedAt },
  };
}

export default function InsightArticlePage({ params }: { params: { slug: string } }) {
  const article = getInsightBySlug(params.slug);
  if (!article) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    datePublished: article.publishedAt,
    author: { "@type": "Organization", name: business.shortName },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <BreadcrumbSchema items={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: article.title }]} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: article.title }]} />
      <PageHero eyebrow={article.category} title={article.title} subtitle={article.excerpt} />
      <article className="mx-auto max-w-2xl px-5 py-14 lg:px-8">
        {article.body.map((p, i) => (
          <p key={i} className="mb-5 text-ink-soft">{p}</p>
        ))}
      </article>
      <CtaBand />
    </>
  );
}
