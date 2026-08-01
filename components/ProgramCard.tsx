import Link from "next/link";
import { Program } from "@/content/types";

export default function ProgramCard({ program }: { program: Program }) {
  return (
    <Link
      href={`/programs/${program.slug}`}
      className="group flex flex-col rounded border border-ink/10 bg-white p-6 transition hover:border-terracotta"
    >
      <p className="font-mono text-[11px] uppercase tracking-widest text-brass">{program.code}</p>
      <h3 className="mt-2 font-display text-xl font-semibold text-ink group-hover:text-terracotta">{program.name}</h3>
      <p className="mt-2 text-sm text-ink-soft">
        {program.groupSize} · {program.duration}
      </p>
      <p className="mt-3 text-sm text-ink-soft">{program.objective}</p>
      <span className="mt-4 text-sm font-semibold text-terracotta">View sample program →</span>
    </Link>
  );
}
