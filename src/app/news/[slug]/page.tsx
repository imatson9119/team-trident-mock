import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { DepthGradient } from "@/components/brand/DepthGradient";
import { formatDate } from "@/lib/format";
import { getArticle, news } from "@/data/news";
import type { ArticleBlock } from "@/types";

export function generateStaticParams() {
  return news.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found" };
  return { title: article.title, description: article.excerpt };
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-10 text-2xl font-bold text-abyss-900">{block.text}</h2>
      );
    case "quote":
      return (
        <figure className="my-8 rounded-xl border-l-4 border-current-500 bg-current-500/5 px-6 py-5">
          <blockquote className="font-display text-lg font-semibold text-abyss-900">
            &ldquo;{block.text}&rdquo;
          </blockquote>
          {block.cite && (
            <figcaption className="mt-2 text-sm text-ink-soft">
              — {block.cite}
            </figcaption>
          )}
        </figure>
      );
    case "ul":
      return (
        <ul className="mt-5 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-ink-soft">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current-500"
              />
              {item}
            </li>
          ))}
        </ul>
      );
    default:
      return <p className="mt-5 leading-relaxed text-ink-soft">{block.text}</p>;
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <section className="relative overflow-hidden">
        <DepthGradient />
        <div className="relative mx-auto max-w-3xl px-6 pt-20 pb-16 md:pt-28 md:pb-20">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-current-300 hover:text-current-400"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            All news
          </Link>
          <div className="mt-6">
            <Badge tone="onDark">{article.category}</Badge>
          </div>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
            {article.title}
          </h1>
          <time
            dateTime={article.date}
            className="mt-5 block font-mono text-sm text-mist-300"
          >
            {formatDate(article.date)}
          </time>
        </div>
      </section>

      <article className="bg-foam-50">
        <div className="mx-auto max-w-3xl px-6 py-14 md:py-16">
          <p className="text-lg font-medium leading-relaxed text-abyss-900">
            {article.excerpt}
          </p>
          {article.body.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>
      </article>

      <CTABand
        title="Keep reading, or start talking."
        lede="More stories on the news page — or skip ahead and tell us what you need."
      >
        <ButtonLink href="/news" size="lg" variant="onDark">
          More news
        </ButtonLink>
        <ButtonLink href="/contact" size="lg">
          Contact us
        </ButtonLink>
      </CTABand>
    </>
  );
}
