import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "RFP Received",
  robots: { index: false, follow: false },
};

export default function ConfirmationPage({ searchParams }: { searchParams: { ref?: string } }) {
  return (
    <section className="mx-auto max-w-2xl px-5 py-24 text-center lg:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-terracotta">Request received</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink lg:text-4xl">
        Thanks — your proposal request is in.
      </h1>
      {searchParams.ref && (
        <p className="mt-4 text-ink-soft">
          Reference number: <span className="font-mono font-semibold text-ink">{searchParams.ref}</span>
        </p>
      )}
      <p className="mt-4 text-ink-soft">
        A member of our team will follow up within 24–48 hours with a scoped proposal. In the meantime, feel free
        to explore sample programs or destinations.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/programs" className="rounded bg-terracotta px-5 py-3 text-sm font-semibold text-white">
          View sample programs
        </Link>
        <Link href="/" className="rounded border border-ink/20 px-5 py-3 text-sm font-semibold text-ink">
          Back to homepage
        </Link>
      </div>
    </section>
  );
}
