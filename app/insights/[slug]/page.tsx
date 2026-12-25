import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";
import FAQSchema from "@/components/schema/FAQSchema";
import { insightArticles, getInsightBySlug } from "@/content/insights";
import { business } from "@/content/business";

function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function generateStaticParams() {
  return insightArticles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getInsightBySlug(params.slug);
  if (!article) return {};
  return pageMetadata({
    title: article.seoTitle || article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    image: article.heroImage,
    imageAlt: article.heroAlt,
    publishedTime: article.publishedAt,
  });
}

export default function InsightArticlePage({ params }: { params: { slug: string } }) {
  const article = getInsightBySlug(params.slug);
  if (!article) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    datePublished: article.publishedAt,
    description: article.excerpt,
    dateModified: article.updatedAt || article.publishedAt,
    mainEntityOfPage: `${business.siteUrl}/insights/${article.slug}`,
    author: { "@type": "Organization", name: business.shortName, url: business.siteUrl },
    publisher: { "@type": "Organization", name: business.shortName, url: business.siteUrl },
    ...(article.heroImage
      ? { image: article.heroImage.startsWith("http") ? article.heroImage : `${business.siteUrl}${article.heroImage}` }
      : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {article.faqs && article.faqs.length > 0 && <FAQSchema faqs={article.faqs} />}
      <BreadcrumbSchema items={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: article.title }]} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: article.title }]} />
      <PageHero eyebrow={article.category} title={article.title} subtitle={article.excerpt} />
      <article className="mx-auto max-w-2xl px-5 py-14 lg:px-8">
        <p className="mb-8 text-xs uppercase tracking-widest text-ink-soft">
          {business.shortName} editorial team · Published{" "}
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          {article.updatedAt && article.updatedAt !== article.publishedAt && (
            <>
              {" "}· Updated <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
            </>
          )}
        </p>
        {article.heroImage && (
          <figure className="mb-10">
            <Image
              src={article.heroImage}
              alt={article.heroAlt || ""}
              width={1200}
              height={675}
              className="h-auto w-full rounded"
            />
            <figcaption className="mt-2 text-xs text-ink-soft">
              {article.heroCredit ? (
                <>
                  {article.heroCaption ? `${article.heroCaption} ` : ""}Photo:{" "}
                  <a href={article.heroCredit.url} target="_blank" rel="noopener noreferrer" className="underline">
                    {article.heroCredit.name}
                  </a>{" "}
                  on {article.heroCredit.source}
                </>
              ) : (
                article.heroCaption || "Illustration only, not a real venue or program."
              )}
            </figcaption>
          </figure>
        )}
        {article.body.map((p, i) => (
          <p key={i} className="mb-5 text-ink-soft">{p}</p>
        ))}
        {article.sections?.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-4 mt-10 font-display text-xl font-semibold text-ink">{section.heading}</h2>
            {section.paragraphs.map((p, i) => (
              <p key={i} className="mb-5 text-ink-soft">{p}</p>
            ))}
          </section>
        ))}
        {article.faqs && article.faqs.length > 0 && (
          <section>
            <h2 className="mb-4 mt-10 font-display text-xl font-semibold text-ink">Frequently asked questions</h2>
            {article.faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="mb-2 mt-6 font-display text-base font-semibold text-ink">{faq.question}</h3>
                <p className="mb-5 text-ink-soft">{faq.answer}</p>
              </div>
            ))}
          </section>
        )}
        {article.internalLinks && article.internalLinks.length > 0 && (
          <section>
            <h2 className="mb-4 mt-10 font-display text-xl font-semibold text-ink">Related planning pages</h2>
            <ul className="space-y-2">
              {article.internalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-terracotta hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        {article.sources && article.sources.length > 0 && (
          <section>
            <h2 className="mb-4 mt-10 font-display text-xl font-semibold text-ink">Sources</h2>
            <ul className="space-y-2">
              {article.sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} className="text-sm text-terracotta hover:underline" target="_blank" rel="noopener noreferrer">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
      <CtaBand />
    </>
  );
}
