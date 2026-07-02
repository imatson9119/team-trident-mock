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
    <div>
      <p
        className={`font-mono text-4xl font-medium tracking-tight sm:text-5xl ${
          onDark ? "text-current-300" : "text-current-700"
        }`}
      >
        {value}
      </p>
      <p
        className={`mt-2 text-sm ${onDark ? "text-mist-300" : "text-ink-soft"}`}
      >
        {label}
      </p>
    </div>
  );
}
