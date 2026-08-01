export default function PlaceholderNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded border border-dashed border-terracotta/50 bg-terracotta/5 px-4 py-3 font-mono text-xs text-terracotta">
      {children}
    </p>
  );
}
