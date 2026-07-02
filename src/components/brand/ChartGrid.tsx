/**
 * Flat ink field ruled like a nautical chart: fine graticule lines with
 * occasional coordinate ticks. Replaces gradient backdrops on dark sections.
 * Parent must be `relative overflow-hidden`.
 */
export function ChartGrid({
  className,
  contours = false,
}: {
  className?: string;
  contours?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className ?? ""}`}
    >
      <div className="absolute inset-0 bg-abyss-900" />
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern
            id="graticule"
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M96 0H0V96"
              fill="none"
              stroke="rgb(247 245 239 / 0.055)"
              strokeWidth="1"
            />
            <path
              d="M0 48h6M48 0v6"
              stroke="rgb(247 245 239 / 0.10)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#graticule)" />
        {contours && (
          <g
            fill="none"
            stroke="rgb(143 176 200 / 0.14)"
            strokeWidth="1"
          >
            <path d="M-40 84 C 160 44, 320 124, 520 84 S 880 44, 1200 92 S 1560 132, 1920 84" />
            <path d="M-40 164 C 200 124, 360 204, 560 164 S 920 124, 1240 172 S 1600 212, 1920 164" />
            <path d="M-40 244 C 180 204, 340 284, 540 244 S 900 204, 1220 252 S 1580 292, 1920 244" />
          </g>
        )}
      </svg>
    </div>
  );
}
