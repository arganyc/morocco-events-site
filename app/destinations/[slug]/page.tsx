import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import PlaceholderNote from "@/components/PlaceholderNote";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";
import { destinations, getDestinationBySlug } from "@/content/destinations";
import { services } from "@/content/services";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const destination = getDestinationBySlug(params.slug);
  if (!destination) return {};
  return {
    title: `${destination.name} — Morocco Meetings & Event Venues`,
    description: destination.summary,
    alternates: { canonical: `/destinations/${destination.slug}` },
  };
}

export default function DestinationDetailPage({ params }: { params: { slug: string } }) {
  const destination = getDestinationBySlug(params.slug);
  if (!destination) notFound();

  const relatedServices = services.filter((s) => destination.relatedServices.includes(s.slug));
  const hasVerifyFlag = destination.season.includes("[VERIFY") || destination.gettingThere.includes("[VERIFY");

  return (
    <>
      <BreadcrumbSchema items={[{ label: "Home", href: "/" }, { label: "Destinations", href: "/destinations" }, { label: destination.name }]} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Destinations", href: "/destinations" }, { label: destination.name }]} />
      <PageHero eyebrow={destination.region} title={destination.name} subtitle={destination.summary} />

      <section className="mx-auto grid max-w-content gap-12 px-5 py-14 lg:grid-cols-3 lg:px-8">
        <div className="lg:col-span-2">
          {destination.description.map((p, i) => (
            <p key={i} className="mb-4 text-ink-soft">
              {p}
            </p>
          ))}

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded border border-ink/10 bg-white p-5">
              <h3 className="font-mono text-xs uppercase tracking-widest text-terracotta">Getting there</h3>
              <p className="mt-2 text-sm text-ink-soft">{destination.gettingThere}</p>
            </div>
            <div className="rounded border border-ink/10 bg-white p-5">
              <h3 className="font-mono text-xs uppercase tracking-widest text-terracotta">Season</h3>
              <p className="mt-2 text-sm text-ink-soft">{destination.season}</p>
            </div>
          </div>

          {hasVerifyFlag && (
            <div className="mt-6">
              <PlaceholderNote>
                Flight routes, drive times, and seasonal guidance on this page are marked [VERIFY] and must be
                confirmed against current sources before publishing.
              </PlaceholderNote>
            </div>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded border border-ink/10 bg-white p-6">
            <h3 className="font-display text-base font-semibold text-ink">Best for</h3>
            <ul className="mt-3 space-y-2">
              {destination.bestFor.map((b) => (
                <li key={b} className="text-sm text-ink-soft">
                  {b}
                </li>
              ))}
            </ul>
          </div>
          {relatedServices.length > 0 && (
            <div className="rounded border border-ink/10 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-ink">Related services</h3>
              <ul className="mt-3 space-y-2">
                {relatedServices.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="text-sm text-terracotta hover:underline">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Link
            href={`/request-proposal?destination=${destination.slug}`}
            className="block rounded bg-terracotta px-5 py-3 text-center text-sm font-semibold text-white hover:bg-terracotta-soft"
          >
            Request a proposal for {destination.name}
          </Link>
        </aside>
      </section>

      <CtaBand />
    </>
  );
}
