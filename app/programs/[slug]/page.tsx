import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import PlaceholderNote from "@/components/PlaceholderNote";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";
import { programs, getProgramBySlug } from "@/content/programs";
import { destinations } from "@/content/destinations";
import { services } from "@/content/services";

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const program = getProgramBySlug(params.slug);
  if (!program) return {};
  return {
    title: `${program.name} — Sample Morocco Program`,
    description: program.objective,
    alternates: { canonical: `/programs/${program.slug}` },
  };
}

export default function ProgramDetailPage({ params }: { params: { slug: string } }) {
  const program = getProgramBySlug(params.slug);
  if (!program) notFound();

  const relatedDestinations = destinations.filter((d) => program.relatedDestinations.includes(d.slug));
  const relatedServices = services.filter((s) => program.relatedServices.includes(s.slug));

  return (
    <>
      <BreadcrumbSchema items={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: program.name }]} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: program.name }]} />
      <PageHero eyebrow={program.code} title={program.name} subtitle={program.objective} />

      <section className="mx-auto max-w-content px-5 pt-10 lg:px-8">
        <div className="grid gap-px overflow-hidden rounded border border-ink/10 bg-ink/10 sm:grid-cols-5">
          {program.atAGlance.map((item) => (
            <div key={item.label} className="bg-white p-4">
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">{item.label}</div>
              <div className="mt-1 text-sm font-medium text-ink">{item.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-content gap-12 px-5 py-14 lg:grid-cols-3 lg:px-8">
        <div className="lg:col-span-2">
          <h2 className="font-display text-xl font-semibold text-ink">Day-by-day outline</h2>
          <ol className="mt-5 space-y-5">
            {program.itinerary.map((day) => (
              <li key={day.day} className="border-l-2 border-terracotta/40 pl-5">
                <p className="font-mono text-xs uppercase tracking-widest text-terracotta">{day.day}</p>
                <h3 className="mt-1 font-display text-base font-semibold text-ink">{day.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{day.description}</p>
              </li>
            ))}
          </ol>

          <h2 className="mt-10 font-display text-xl font-semibold text-ink">What&apos;s included</h2>
          <ul className="mt-4 space-y-2">
            {program.includedCategories.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm text-ink-soft">
                <span aria-hidden="true" className="mt-1 text-terracotta">—</span>
                {c}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 font-display text-xl font-semibold text-ink">Customization options</h2>
          <ul className="mt-4 space-y-2">
            {program.customization.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm text-ink-soft">
                <span aria-hidden="true" className="mt-1 text-brass">+</span>
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <PlaceholderNote>{program.seasonalNotes}</PlaceholderNote>
          </div>
        </div>

        <aside className="space-y-6">
          {relatedDestinations.length > 0 && (
            <div className="rounded border border-ink/10 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-ink">Destinations in this program</h3>
              <ul className="mt-3 space-y-2">
                {relatedDestinations.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/destinations/${d.slug}`} className="text-sm text-terracotta hover:underline">
                      {d.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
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
            href={`/request-proposal?program=${program.slug}`}
            className="block rounded bg-terracotta px-5 py-3 text-center text-sm font-semibold text-white hover:bg-terracotta-soft"
          >
            Request a customized version
          </Link>
        </aside>
      </section>

      <CtaBand />
    </>
  );
}
