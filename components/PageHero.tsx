export default function PageHero({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <section className="border-b border-ink/10 bg-sand-dim py-16 lg:py-20">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-terracotta">{eyebrow}</p>
        <h1 className="max-w-3xl font-display text-3xl font-semibold text-ink lg:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-ink-soft">{subtitle}</p>}
      </div>
    </section>
  );
}
