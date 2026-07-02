/**
 * Concentric sonar rings, used behind stats and testimonial sections.
 * Decorative only; parent must be `relative overflow-hidden`.
 */
export function SonarRings({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${className ?? ""}`}
    >
      <div className="relative h-[28rem] w-[28rem]">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-full border border-current-400/30 motion-safe:animate-sonar"
            style={{ animationDelay: `${i * 1.6}s` }}
          />
        ))}
        <div className="absolute inset-[42%] rounded-full bg-current-400/20 blur-xl" />
      </div>
    </div>
  );
}
