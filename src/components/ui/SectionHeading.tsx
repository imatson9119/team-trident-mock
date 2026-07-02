import type { ReactNode } from "react";

/**
 * Editorial section header: ruled top line, mono kicker on the left,
 * display title beneath, optional supporting text set to the right
 * on wide screens. Deliberately not centered.
 */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  onDark = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center"; // retained for call-site compatibility
  onDark?: boolean;
}) {
  return (
    <div
      className={`border-t-2 pt-6 ${onDark ? "border-foam-50/25" : "border-ink"}`}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {eyebrow && (
            <p
              className={`eyebrow mb-4 ${onDark ? "text-mist-300" : "text-ink-soft"}`}
            >
              {eyebrow}
            </p>
          )}
          <h2
            className={`text-4xl sm:text-5xl ${onDark ? "text-foam-50" : "text-abyss-900"}`}
          >
            {title}
          </h2>
        </div>
        {lede && (
          <p
            className={`self-end text-base leading-relaxed lg:col-span-5 lg:col-start-8 ${
              onDark ? "text-mist-300" : "text-ink-soft"
            }`}
          >
            {lede}
          </p>
        )}
      </div>
    </div>
  );
}
