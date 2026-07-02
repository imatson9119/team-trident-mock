import type { ReactNode } from "react";
import { ChartGrid } from "@/components/brand/ChartGrid";

export function CTABand({
  title,
  lede,
  children,
}: {
  title: ReactNode;
  lede?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden">
      <ChartGrid />
      <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-4xl text-foam-50 sm:text-5xl md:text-6xl">
              {title}
            </h2>
            {lede && (
              <p className="mt-4 max-w-xl text-base leading-relaxed text-mist-300">
                {lede}
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
