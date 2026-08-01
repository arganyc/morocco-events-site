/**
 * Displays only verified facts. Each stat is optional — if the value
 * is null/unset in content/business.ts, the item is omitted rather
 * than showing a fabricated placeholder number on a live page.
 */
export default function TrustStrip({ items }: { items: { label: string; value: string | null }[] }) {
  const visible = items.filter((i) => i.value);
  if (visible.length === 0) return null;

  return (
    <div className="grid grid-cols-2 gap-px border border-ink/10 bg-ink/10 md:grid-cols-4">
      {visible.map((item) => (
        <div key={item.label} className="bg-white p-6">
          <div className="font-display text-2xl font-semibold text-terracotta">{item.value}</div>
          <div className="mt-1 text-xs text-ink-soft">{item.label}</div>
        </div>
      ))}
    </div>
  );
}
