import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { WavePattern } from "@/components/brand/WavePattern";
import { formatDate } from "@/lib/format";
import { news } from "@/data/news";

export const metadata: Metadata = {
  title: "News",
  description:
    "Company updates, client success stories, veteran spotlights, and industry insight from Team Trident.",
};

const headerTints: Record<string, string> = {
  "Client Success": "from-current-700 to-abyss-800",
  "Veteran Spotlight": "from-brass-600 to-abyss-800",
  Company: "from-abyss-700 to-abyss-900",
  Industry: "from-current-500 to-abyss-700",
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="News"
        title="Stories from the field."
        lede="Client successes, veteran spotlights, and where the industry is headed next."
      />

      <section className="bg-foam-50">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.map((article, i) => (
              <Reveal key={article.slug} delay={i * 70} className="h-full">
                <Link
                  href={`/news/${article.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-foam-200 bg-white shadow-lg shadow-abyss-900/5 transition-all duration-200 hover:border-current-500/50 motion-safe:hover:-translate-y-1"
                >
                  <div
                    className={`relative h-36 bg-gradient-to-br ${headerTints[article.category] ?? headerTints.Company}`}
                  >
                    <WavePattern className="text-white/25" />
                    <span className="absolute bottom-4 left-5">
                      <Badge tone="onDark">{article.category}</Badge>
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <time
                      dateTime={article.date}
                      className="font-mono text-xs text-mist-400"
                    >
                      {formatDate(article.date)}
                    </time>
                    <h2 className="mt-2 text-lg font-bold leading-snug text-abyss-900 group-hover:text-current-700">
                      {article.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
                      {article.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-current-700">
                      Read article
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Want to be our next success story?"
        lede="Every article on this page started with a conversation."
      >
        <ButtonLink href="/contact" size="lg">
          Get in touch
        </ButtonLink>
      </CTABand>
    </>
  );
}
