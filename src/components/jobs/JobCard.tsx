import Link from "next/link";
import { ArrowRight, Briefcase, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/format";
import type { Job } from "@/types";

export function JobCard({ job }: { job: Job }) {
  return (
    <Link
      href={`/jobs/${job.slug}`}
      className="group block rounded-xl border border-foam-200 bg-white p-6 shadow-lg shadow-abyss-900/5 transition-all duration-200 hover:border-current-500/50 motion-safe:hover:-translate-y-1"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge>{job.category}</Badge>
        <Badge tone="brass">{job.type}</Badge>
        {job.rotation && <Badge tone="navy">{job.rotation} rotation</Badge>}
      </div>
      <h3 className="mt-4 text-xl font-bold text-abyss-900 group-hover:text-current-700">
        {job.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{job.summary}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
        <span className="inline-flex items-center gap-1.5">
          <MapPin aria-hidden="true" className="h-4 w-4 text-current-500" />
          {job.location}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Briefcase aria-hidden="true" className="h-4 w-4 text-current-500" />
          {job.type}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock aria-hidden="true" className="h-4 w-4 text-current-500" />
          Posted {formatDate(job.postedDate)}
        </span>
      </div>
      <span className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-current-700">
        View details & apply
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
