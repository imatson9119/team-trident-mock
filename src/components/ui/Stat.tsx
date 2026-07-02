export function Stat({
  value,
  label,
  onDark = true,
}: {
  value: string;
  label: string;
  onDark?: boolean;
}) {
  return (
    <div
      className={`border-t pt-3 ${onDark ? "border-foam-50/25" : "border-ink/30"}`}
    >
      <p
        className={`font-display text-4xl font-bold sm:text-5xl ${
          onDark ? "text-foam-50" : "text-abyss-900"
        }`}
      >
        {value}
      </p>
      <p
        className={`mt-2 font-mono text-[11px] uppercase tracking-[0.12em] ${
          onDark ? "text-mist-400" : "text-ink-soft"
        }`}
      >
        {label}
      </p>
    </div>
  );
}
