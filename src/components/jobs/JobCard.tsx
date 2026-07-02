import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/format";
import type { Job } from "@/types";

export function JobCard({ job }: { job: Job }) {
  return (
    <Link
      href={`/jobs/${job.slug}`}
      className="group block border-b border-foam-200 py-6 transition-colors hover:bg-foam-100"
    >
      <div className="grid items-baseline gap-3 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-4">
          <h3 className="font-display text-2xl font-bold uppercase text-abyss-900 group-hover:text-brass-600">
            {job.title}
          </h3>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
            {job.location}
          </p>
        </div>
        <p className="text-sm leading-relaxed text-ink-soft md:col-span-4">
          {job.summary}
        </p>
        <div className="flex flex-wrap items-center gap-2 md:col-span-3">
          <Badge>{job.category}</Badge>
          <Badge tone="brass">{job.type}</Badge>
          {job.rotation && <Badge tone="navy">{job.rotation}</Badge>}
          <span className="w-full font-mono text-[10px] uppercase tracking-[0.1em] text-mist-400">
            Posted {formatDate(job.postedDate)}
          </span>
        </div>
        <ArrowRight
          aria-hidden="true"
          className="hidden h-6 w-6 justify-self-end text-brass-600 transition-transform group-hover:translate-x-1 md:col-span-1 md:block"
        />
      </div>
    </Link>
  );
}
