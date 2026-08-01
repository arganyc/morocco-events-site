import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceCard from "@/components/ServiceCard";
import CtaBand from "@/components/CtaBand";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services — Morocco Event Production, MICE & Tailor-Made Travel",
  description:
    "Meetings and incentives, conferences and congresses, corporate event production, executive retreats, destination weddings, luxury group travel, tailor-made tours, and transportation — all delivered in Morocco.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
      <PageHero
        eyebrow="Services"
        title="Full-service program delivery, start to finish"
        subtitle="Every service below is delivered by the same in-country team — so a program that combines a conference, a gala, and a leisure extension still has one point of accountability."
      />
      <section className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
