import { WavePattern } from "./WavePattern";

/**
 * Layered abyss-to-current gradient backdrop for dark hero and CTA bands.
 * Absolutely positioned; parent must be `relative overflow-hidden`.
 */
export function DepthGradient({
  waves = true,
  className,
}: {
  waves?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className ?? ""}`}
    >
      <div className="absolute inset-0 bg-abyss-900" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_85%_-10%,rgba(15,168,160,0.28),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_10%_110%,rgba(26,58,87,0.9),transparent_65%)]" />
      {waves && (
        <WavePattern animated className="text-current-400/40" />
      )}
    </div>
  );
}
