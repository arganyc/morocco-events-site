import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import RfpForm from "@/components/rfp/RfpForm";
import { RfpInput } from "@/lib/validation";
import { getServiceBySlug } from "@/content/services";
import { getDestinationBySlug } from "@/content/destinations";
import { getProgramBySlug } from "@/content/programs";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Request a Proposal",
    description:
      "Tell us about your Morocco program and we'll follow up with a scoped proposal within 24–48 hours.",
    path: "/request-proposal",
  }),
  robots: { index: true, follow: true },
};

export default function RequestProposalPage({
  searchParams,
}: {
  searchParams: { service?: string; destination?: string; program?: string };
}) {
  const prefill: Partial<RfpInput> = {};

  const destination = searchParams.destination ? getDestinationBySlug(searchParams.destination) : undefined;
  if (destination) prefill.destinations = [destination.slug];

  const program = searchParams.program ? getProgramBySlug(searchParams.program) : undefined;
  if (program) {
    prefill.destinations = program.relatedDestinations;
  }

  const service = searchParams.service ? getServiceBySlug(searchParams.service) : undefined;

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Request a Proposal" }]} />
      <PageHero
        eyebrow="Request a Proposal"
        title="Tell us about your program"
        subtitle={
          service
            ? `Starting from ${service.name} — adjust anything below.`
            : "Five short steps. We'll follow up with a scoped proposal within 24–48 hours."
        }
      />
      <section className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
        <RfpForm prefill={prefill} />
      </section>
    </>
  );
}
