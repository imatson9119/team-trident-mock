import type { ReactNode } from "react";

export function Card({
  children,
  onDark = false,
  hover = false,
  className,
}: {
  children: ReactNode;
  onDark?: boolean;
  hover?: boolean;
  className?: string;
}) {
  return (
    <div
      className={[
        "rounded-xl p-7",
        onDark
          ? "border border-abyss-700 bg-abyss-800 shadow-lg shadow-current-400/5"
          : "border border-foam-200 bg-white shadow-lg shadow-abyss-900/5",
        hover
          ? "transition-transform duration-200 motion-safe:hover:-translate-y-1"
          : "",
        className ?? "",
      ].join(" ")}
    >
      {children}
    </div>
  );
}
