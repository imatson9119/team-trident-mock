import type { Testimonial } from "@/types";

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col border-t-2 border-brass-500 pt-6">
      <blockquote className="flex-1 text-lg leading-relaxed text-foam-50">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em]">
        <span className="text-foam-50">{t.attribution}</span>
        <span className="mt-1 block text-mist-400">{t.org}</span>
      </figcaption>
    </figure>
  );
}
