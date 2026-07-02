/**
 * Static concentric range rings, drawn like a radar chart overlay.
 * Decorative only; parent must be `relative overflow-hidden`.
 */
export function SonarRings({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className={`pointer-events-none absolute h-[26rem] w-[26rem] ${className ?? ""}`}
      fill="none"
    >
      {[60, 110, 160, 195].map((r) => (
        <circle
          key={r}
          cx="200"
          cy="200"
          r={r}
          stroke="rgb(143 176 200 / 0.18)"
          strokeWidth="1"
        />
      ))}
      <path
        d="M200 5v390M5 200h390"
        stroke="rgb(143 176 200 / 0.12)"
        strokeWidth="1"
      />
      <circle cx="200" cy="200" r="3" fill="rgb(224 90 31 / 0.7)" />
    </svg>
  );
}
