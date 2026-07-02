import { Quote } from "lucide-react";
import type { Testimonial } from "@/types";

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-xl border border-abyss-700 bg-abyss-800 p-7 shadow-lg shadow-current-400/5">
      <Quote aria-hidden="true" className="h-7 w-7 text-current-400" />
      <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foam-100">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 border-t border-abyss-700 pt-4">
        <p className="font-display text-sm font-semibold text-white">
          {t.attribution}
        </p>
        <p className="mt-0.5 text-sm text-mist-400">{t.org}</p>
      </figcaption>
    </figure>
  );
}
