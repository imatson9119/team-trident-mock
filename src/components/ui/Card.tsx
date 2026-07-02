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
        "border p-7",
        onDark
          ? "border-abyss-700 bg-abyss-800"
          : "border-foam-200 bg-white",
        hover
          ? "transition-colors duration-150 hover:border-brass-500"
          : "",
        className ?? "",
      ].join(" ")}
    >
      {children}
    </div>
  );
}
