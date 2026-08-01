import Link from "next/link";
import { Service } from "@/content/types";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col rounded border border-ink/10 bg-white p-6 transition hover:border-terracotta"
    >
      <p className="font-mono text-[11px] uppercase tracking-widest text-brass">{service.audience}</p>
      <h3 className="mt-3 font-display text-lg font-semibold text-ink group-hover:text-terracotta">{service.name}</h3>
      <p className="mt-2 text-sm text-ink-soft">{service.summary}</p>
      <span className="mt-4 text-sm font-semibold text-terracotta">Learn more →</span>
    </Link>
  );
}
