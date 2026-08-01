import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-content flex-col items-start px-5 py-24 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-terracotta">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-ink">This page hasn&apos;t been mapped yet</h1>
      <p className="mt-4 max-w-md text-ink-soft">
        The page you&apos;re looking for doesn&apos;t exist, may have moved, or hasn&apos;t been published. Try one of these
        instead:
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="rounded bg-terracotta px-5 py-3 text-sm font-semibold text-white">
          Back to homepage
        </Link>
        <Link href="/destinations" className="rounded border border-ink/20 px-5 py-3 text-sm font-semibold text-ink">
          Explore destinations
        </Link>
        <Link href="/contact" className="rounded border border-ink/20 px-5 py-3 text-sm font-semibold text-ink">
          Contact us
        </Link>
      </div>
    </section>
  );
}
