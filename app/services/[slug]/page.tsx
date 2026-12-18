import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import ServiceSchema from "@/components/schema/ServiceSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";
import { services, getServiceBySlug } from "@/content/services";
import { destinations } from "@/content/destinations";
import { programs } from "@/content/programs";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return {};
  return pageMetadata({
    title: `${service.name} in Morocco`,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const relatedDestinations = destinations.filter((d) => service.relatedDestinations.includes(d.slug));
  const relatedPrograms = programs.filter((p) => service.relatedPrograms.includes(p.slug));

  return (
    <>
      <BreadcrumbSchema items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.name }]} />
      <ServiceSchema name={service.name} description={service.summary} url={`/services/${service.slug}`} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.name }]} />
      <PageHero eyebrow={service.audience} title={service.name} subtitle={service.summary} />

      <section className="mx-auto grid max-w-content gap-12 px-5 py-14 lg:grid-cols-3 lg:px-8">
        <div className="lg:col-span-2">
          {service.description.map((p, i) => (
            <p key={i} className="mb-4 text-ink-soft">
              {p}
            </p>
          ))}

          <h2 className="mt-8 font-display text-xl font-semibold text-ink">What&apos;s included</h2>
          <ul className="mt-4 space-y-3">
            {service.capabilities.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm text-ink-soft">
                <span aria-hidden="true" className="mt-1 text-terracotta">—</span>
                {c}
              </li>
            ))}
          </ul>
        </div>

        <aside className="space-y-6">
          {relatedDestinations.length > 0 && (
            <div className="rounded border border-ink/10 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-ink">Related destinations</h3>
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
          {relatedPrograms.length > 0 && (
            <div className="rounded border border-ink/10 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-ink">Sample programs</h3>
              <ul className="mt-3 space-y-2">
                {relatedPrograms.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/programs/${p.slug}`} className="text-sm text-terracotta hover:underline">
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Link
            href={`/request-proposal?service=${service.slug}`}
            className="block rounded bg-terracotta px-5 py-3 text-center text-sm font-semibold text-white hover:bg-terracotta-soft"
          >
            Request a proposal for this service
          </Link>
        </aside>
      </section>

      <CtaBand
        title={`Ready to scope a ${service.name.toLowerCase()} program?`}
        subtitle="Tell us your objectives and group size — we'll follow up with a tailored proposal."
      />
    </>
  );
}
