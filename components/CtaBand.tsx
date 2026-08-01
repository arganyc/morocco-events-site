import Link from "next/link";

export default function CtaBand({
  title = "Ready to bring your program to Morocco?",
  subtitle = "Tell us about your group and we'll follow up with a scoped proposal.",
  primaryHref = "/request-proposal",
  primaryLabel = "Request a Proposal",
  secondaryHref = "/contact",
  secondaryLabel = "Talk to our team",
}: {
  title?: string;
  subtitle?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="bg-terracotta py-16 text-white">
      <div className="mx-auto flex max-w-content flex-col items-start gap-6 px-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-semibold lg:text-3xl">{title}</h2>
          <p className="mt-2 max-w-xl text-white/85">{subtitle}</p>
        </div>
        <div className="flex flex-shrink-0 gap-3">
          <Link href={primaryHref} className="rounded bg-white px-6 py-3 text-sm font-semibold text-terracotta">
            {primaryLabel}
          </Link>
          <Link href={secondaryHref} className="rounded border border-white/50 px-6 py-3 text-sm font-semibold text-white">
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
