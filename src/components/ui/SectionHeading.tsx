import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "center",
  onDark = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  onDark?: boolean;
}) {
  return (
    <div
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <p
          className={`eyebrow mb-3 ${onDark ? "text-current-400" : "text-current-700"}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl font-bold sm:text-4xl ${onDark ? "text-white" : "text-abyss-900"}`}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={`mt-4 text-lg leading-relaxed ${onDark ? "text-mist-300" : "text-ink-soft"}`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
