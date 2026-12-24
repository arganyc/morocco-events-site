import Image from "next/image";
import Link from "next/link";

export default function Hero({
  eyebrow,
  title,
  subtitle,
  primaryCta = { label: "Request a Proposal", href: "/request-proposal" },
  secondaryCta = { label: "Explore Morocco", href: "/why-morocco" },
  image,
}: {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  image?: { src: string; alt: string };
}) {
  const text = (
    <>
      {eyebrow && (
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-brass-soft">{eyebrow}</p>
      )}
      <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight lg:text-6xl">{title}</h1>
      <p className="mt-6 max-w-xl text-lg text-sand/80">{subtitle}</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href={primaryCta.href}
          className="rounded bg-terracotta px-6 py-3 text-sm font-semibold text-white transition hover:bg-terracotta-soft"
        >
          {primaryCta.label}
        </Link>
        <Link
          href={secondaryCta.href}
          className="rounded border border-sand/30 px-6 py-3 text-sm font-semibold text-sand transition hover:border-sand"
        >
          {secondaryCta.label} →
        </Link>
      </div>
    </>
  );

  return (
    <section className="relative overflow-hidden bg-midnight-deep bg-gradient-to-b from-midnight-deep to-midnight py-24 text-sand lg:py-32">
      <div className="mx-auto max-w-content px-5 lg:px-8">
        {image ? (
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>{text}</div>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -right-3 -top-3 h-full w-full rounded border border-brass/40"
              />
              <figure className="relative aspect-[4/3] overflow-hidden rounded shadow-2xl ring-1 ring-sand/20">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </figure>
            </div>
          </div>
        ) : (
          text
        )}
      </div>
    </section>
  );
}
