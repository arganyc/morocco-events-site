import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import CtaBand from "@/components/CtaBand";
import AudienceSelector from "@/components/AudienceSelector";
import ServiceCard from "@/components/ServiceCard";
import DestinationCard from "@/components/DestinationCard";
import ProgramCard from "@/components/ProgramCard";
import TrustStrip from "@/components/TrustStrip";
import PlaceholderNote from "@/components/PlaceholderNote";
import { services } from "@/content/services";
import { destinations } from "@/content/destinations";
import { programs } from "@/content/programs";
import { business } from "@/content/business";

export const metadata: Metadata = {
  title: `${business.shortName} — Morocco Meetings, Events & Tailor-Made Journeys`,
  description:
    "Morocco Events designs and operates meetings, incentives, conferences, executive retreats, destination weddings, and tailor-made journeys across Morocco, with dedicated support for U.S. and North American planners.",
  alternates: { canonical: "/" },
};

const process = [
  { step: "01", title: "Discover", description: "We learn your objectives, audience, and constraints on an initial call." },
  { step: "02", title: "Design", description: "A tailored program concept and destination recommendation, built around your brief." },
  { step: "03", title: "Propose", description: "A detailed, itemized proposal — venues, inclusions, and a day-by-day outline." },
  { step: "04", title: "Prepare", description: "Contracting, room blocks, production planning, and pre-departure logistics." },
  { step: "05", title: "Deliver", description: "On-the-ground execution across every service category, start to finish." },
  { step: "06", title: "Follow through", description: "Post-program debrief, invoicing, and a record ready for next time." },
];

const capabilities = [
  "Venue & hotel sourcing", "Ground transportation", "Event production & staging",
  "Registration & attendee management", "On-site staffing", "Dining & catering coordination",
  "Activities & excursions", "Security coordination", "Guest support & concierge",
];

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Meetings · Incentives · Weddings · Tailor-Made Travel"
        title={business.tagline}
        subtitle="Morocco Events is the in-country partner for program design, venues, transportation, production, and on-site delivery — so your group experiences Morocco without you having to manage it from abroad."
      />

      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <TrustStrip
          items={[
            { label: "Years operating in Morocco", value: business.foundedYear ? String(new Date().getFullYear() - business.foundedYear) : null },
            { label: "Regions covered", value: String(destinations.length) },
            { label: "Service categories", value: String(services.length) },
            { label: "U.S. representation", value: business.northAmericaRepresentative.authorized ? "Available" : null },
          ]}
        />
        {!business.foundedYear && (
          <div className="mt-4">
            <PlaceholderNote>
              Trust-strip figures (years in business, client markets, affiliations) display only once verified —
              see CONTENT_REQUIRED.md.
            </PlaceholderNote>
          </div>
        )}
      </section>

      <section className="mx-auto max-w-content px-5 pb-16 lg:px-8">
        <AudienceSelector />
      </section>

      <section className="border-y border-ink/10 bg-sand-dim py-16 lg:py-20">
        <div className="mx-auto max-w-content px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-terracotta">Why Morocco</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-ink lg:text-4xl">
                A destination that reads as an experience, not a venue
              </h2>
              <p className="mt-4 text-ink-soft">
                A desert dinner under the stars or a reception inside a restored riad is remembered long after a
                ballroom is forgotten. Morocco pairs that visual and cultural range with a relatively short flight
                from the U.S. East Coast and a hospitality sector accustomed to international groups.
              </p>
              <Link href="/why-morocco" className="mt-4 inline-block text-sm font-semibold text-terracotta">
                Why Morocco →
              </Link>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-terracotta">Why Morocco Events</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-ink lg:text-4xl">
                One accountable partner, start to finish
              </h2>
              <p className="mt-4 text-ink-soft">
                We design the program, contract the venues and vendors, and manage delivery on the ground — a
                single point of accountability instead of a chain of subcontracted agencies.
              </p>
              <Link href="/about" className="mt-4 inline-block text-sm font-semibold text-terracotta">
                About Morocco Events →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-5 py-16 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-terracotta">Services</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">What we deliver</h2>
          </div>
          <Link href="/services" className="hidden text-sm font-semibold text-terracotta lg:block">
            All services →
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 8).map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>

      <section className="border-y border-ink/10 bg-midnight py-16 text-sand lg:py-20">
        <div className="mx-auto max-w-content px-5 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-brass-soft">Destinations</p>
          <h2 className="mt-2 font-display text-3xl font-semibold">Six regions, one operating partner</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {destinations.slice(0, 6).map((d) => (
              <Link
                key={d.slug}
                href={`/destinations/${d.slug}`}
                className="group rounded border border-white/15 p-6 transition hover:border-brass"
              >
                <p className="font-mono text-[11px] uppercase tracking-widest text-brass-soft">{d.region}</p>
                <h3 className="mt-2 font-display text-xl font-semibold group-hover:text-brass-soft">{d.name}</h3>
                <p className="mt-2 text-sm text-sand/75">{d.summary}</p>
              </Link>
            ))}
          </div>
          <Link href="/destinations" className="mt-8 inline-block text-sm font-semibold text-brass-soft">
            Explore all destinations →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-content px-5 py-16 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">Sample Programs</p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-ink">Three starting points</h2>
        <p className="mt-3 max-w-2xl text-ink-soft">
          Every program is customized — these outline the shape of what&apos;s possible. Figures shown are illustrative
          planning ranges, not quotes.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {programs.map((p) => (
            <ProgramCard key={p.slug} program={p} />
          ))}
        </div>
      </section>

      <section className="border-y border-ink/10 bg-sand-dim py-16 lg:py-20">
        <div className="mx-auto max-w-content px-5 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-terracotta">How we work</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink">From first call to final invoice</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((p) => (
              <div key={p.step} className="rounded bg-white p-6">
                <div className="font-mono text-sm text-brass">{p.step}</div>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-5 py-16 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">Operational capabilities</p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-ink">The details that make a program work</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {capabilities.map((c) => (
            <span key={c} className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm text-ink-soft">
              {c}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-content px-5 py-16 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">Case Studies & Testimonials</p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-ink">Proof, on our terms — not invented</h2>
        <div className="mt-6 rounded border border-dashed border-ink/20 bg-white p-8 text-center">
          <p className="text-ink-soft">
            Case studies and client testimonials are added only once approved for publication by the client
            involved. Ask us for references and recent program examples directly.
          </p>
          <Link href="/case-studies" className="mt-4 inline-block text-sm font-semibold text-terracotta">
            View case studies →
          </Link>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-sand-dim py-16 lg:py-20">
        <div className="mx-auto max-w-content px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-terracotta">Trust & Safety</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">Risk management & local support</h2>
              <p className="mt-3 text-ink-soft">
                Every program is planned with documented risk-management practices and a local point of contact for
                the duration of the group&apos;s stay.
              </p>
              <Link href="/safety-risk-management" className="mt-3 inline-block text-sm font-semibold text-terracotta">
                Safety & risk management →
              </Link>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-terracotta">Sustainability</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">Responsible group travel</h2>
              <p className="mt-3 text-ink-soft">
                We prioritize locally owned properties and vendors and document specific practices — not generic
                claims — on our sustainability page.
              </p>
              <Link href="/sustainability" className="mt-3 inline-block text-sm font-semibold text-terracotta">
                Sustainability →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
