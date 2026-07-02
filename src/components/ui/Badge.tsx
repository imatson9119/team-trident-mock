import type { ReactNode } from "react";

const tones = {
  teal: "bg-current-500/10 text-current-700 border-current-500/30",
  brass: "bg-brass-500/10 text-brass-600 border-brass-500/30",
  navy: "bg-abyss-800/5 text-abyss-800 border-abyss-800/20",
  onDark: "bg-current-400/10 text-current-300 border-current-400/30",
} as const;

export function Badge({
  children,
  tone = "teal",
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
