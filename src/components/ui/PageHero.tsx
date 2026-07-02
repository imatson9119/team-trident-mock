import type { ReactNode } from "react";
import { ChartGrid } from "@/components/brand/ChartGrid";

export function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden">
      <ChartGrid contours />
      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-16 md:pt-28 md:pb-20">
        <p className="eyebrow text-mist-300">{eyebrow}</p>
        <h1 className="mt-6 max-w-4xl text-5xl text-foam-50 sm:text-6xl md:text-7xl">
          {title}
        </h1>
        {lede && (
          <p className="mt-6 max-w-2xl border-l border-foam-50/25 pl-5 text-lg leading-relaxed text-mist-300">
            {lede}
          </p>
        )}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
