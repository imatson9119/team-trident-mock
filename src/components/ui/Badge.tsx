import type { ReactNode } from "react";

const tones = {
  teal: "border-current-500/50 text-current-700",
  brass: "border-brass-500/60 text-brass-600",
  navy: "border-abyss-800/40 text-abyss-800",
  onDark: "border-mist-400/50 text-mist-300",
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
      className={`inline-flex items-center border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.1em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
