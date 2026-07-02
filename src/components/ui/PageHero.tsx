import type { ReactNode } from "react";
import { DepthGradient } from "@/components/brand/DepthGradient";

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
      <DepthGradient />
      <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-20 md:pt-32 md:pb-24">
        <p className="eyebrow mb-4 text-current-400">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl font-bold text-white sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {lede && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist-300">
            {lede}
          </p>
        )}
        {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
      </div>
    </section>
  );
}
