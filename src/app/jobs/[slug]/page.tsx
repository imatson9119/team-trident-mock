import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Briefcase, Calendar, Clock, MapPin } from "lucide-react";
import { ApplyForm } from "@/components/forms/ApplyForm";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { DepthGradient } from "@/components/brand/DepthGradient";
import { formatDate } from "@/lib/format";
import { getJob, jobs } from "@/data/jobs";

export function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return { title: "Position not found" };
  return {
    title: `${job.title} — ${job.location}`,
    description: job.summary,
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();

  return (
    <>
      <section className="relative overflow-hidden">
        <DepthGradient />
        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-16 md:pt-28 md:pb-20">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-current-300 hover:text-current-400"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            All open positions
          </Link>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge tone="onDark">{job.category}</Badge>
            <Badge tone="brass">{job.type}</Badge>
          </div>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold text-white sm:text-5xl">
            {job.title}
          </h1>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden="true" className="h-4 w-4 text-current-400" />
              {job.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase aria-hidden="true" className="h-4 w-4 text-current-400" />
              {job.type}
            </span>
            {job.rotation && (
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="h-4 w-4 text-current-400" />
                {job.rotation} rotation
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Calendar aria-hidden="true" className="h-4 w-4 text-current-400" />
              Posted {formatDate(job.postedDate)}
            </span>
          </div>
          <div className="mt-8">
            <ButtonLink href="#apply" size="lg">
              Apply now
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-foam-50">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="grid items-start gap-12 lg:grid-cols-5">
            <div className="space-y-10 lg:col-span-3">
              <div>
                <h2 className="text-2xl font-bold text-abyss-900">
                  About the role
                </h2>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  {job.summary}
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-abyss-900">
                  What you&apos;ll do
                </h2>
                <ul className="mt-4 space-y-3">
                  {job.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-ink-soft">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current-500"
                      />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-abyss-900">
                  What you&apos;ll bring
                </h2>
                <ul className="mt-4 space-y-3">
                  {job.qualifications.map((q) => (
                    <li key={q} className="flex items-start gap-3 text-ink-soft">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass-500"
                      />
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div id="apply" className="scroll-mt-24 lg:col-span-2">
              <Card>
                <h2 className="text-2xl font-bold text-abyss-900">
                  Apply for this position
                </h2>
                <div className="mt-6">
                  <ApplyForm position={job.title} />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
