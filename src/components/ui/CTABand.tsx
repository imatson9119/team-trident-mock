import type { ReactNode } from "react";
import { DepthGradient } from "@/components/brand/DepthGradient";
import { TridentMark } from "@/components/brand/Logo";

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
      <DepthGradient waves={false} />
      <TridentMark
        aria-hidden
        className="absolute -right-16 -top-16 h-96 w-96 text-current-400/5"
      />
      <div className="relative mx-auto max-w-7xl px-6 py-20 text-center md:py-24">
        <h2 className="mx-auto max-w-2xl text-3xl font-bold text-white sm:text-4xl">
          {title}
        </h2>
        {lede && (
          <p className="mx-auto mt-4 max-w-xl text-lg text-mist-300">{lede}</p>
        )}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {children}
        </div>
      </div>
    </section>
  );
}
