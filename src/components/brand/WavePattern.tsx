/**
 * Sonar-chart style contour lines, used as a low-opacity backdrop on dark
 * sections. Purely decorative.
 */
export function WavePattern({
  className,
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  const paths = Array.from({ length: 7 }, (_, i) => {
    const y = 20 + i * 14;
    const amp = 6 + (i % 3) * 4;
    return `M-40 ${y} C 80 ${y - amp}, 160 ${y + amp}, 280 ${y - amp / 2} S 460 ${y + amp}, 560 ${y}`;
  });
  return (
    <svg
      viewBox="0 0 520 130"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className ?? ""}`}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className={animated ? "motion-safe:animate-drift" : undefined}
      >
        {paths.map((d, i) => (
          <path key={i} d={d} opacity={0.25 + (i % 3) * 0.12} />
        ))}
      </g>
    </svg>
  );
}
