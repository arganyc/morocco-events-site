import Link from "next/link";
import { Destination } from "@/content/types";

export default function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group flex flex-col justify-between rounded border border-ink/10 bg-white p-6 transition hover:border-terracotta"
    >
      <div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-terracotta">{destination.region}</p>
        <h3 className="mt-2 font-display text-xl font-semibold text-ink group-hover:text-terracotta">
          {destination.name}
        </h3>
        <p className="mt-2 text-sm text-ink-soft">{destination.summary}</p>
      </div>
      <span className="mt-4 text-sm font-semibold text-terracotta">View destination →</span>
    </Link>
  );
}
