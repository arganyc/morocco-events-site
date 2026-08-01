import Link from "next/link";

const audiences = [
  { label: "Incentive Program", href: "/services/meetings-incentives" },
  { label: "Conference", href: "/services/conferences-congresses" },
  { label: "Executive Retreat", href: "/services/executive-retreats-team-building" },
  { label: "Destination Wedding", href: "/services/destination-weddings-celebrations" },
  { label: "Group Journey", href: "/services/luxury-group-travel" },
];

export default function AudienceSelector() {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">I&apos;m planning a...</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {audiences.map((a) => (
          <Link
            key={a.href}
            href={a.href}
            className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-medium text-ink transition hover:border-terracotta hover:text-terracotta"
          >
            {a.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
