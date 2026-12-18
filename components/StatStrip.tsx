// A row of small "glass" tiles with a big number and a caption.
export default function StatStrip({ stats, className = "" }: { stats: { value: string; label: string }[]; className?: string }) {
  return (
    <dl className={`grid grid-cols-2 gap-3 md:grid-cols-4 ${className}`}>
      {stats.map((s) => (
        <div key={s.label} className="glass glass-hover p-5">
          <dd className="text-4xl font-semibold tracking-tight md:text-5xl">{s.value}</dd>
          <dt className="label mt-2">{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}
