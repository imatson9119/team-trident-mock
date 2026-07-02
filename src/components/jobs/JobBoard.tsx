"use client";

import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import { jobCategories, jobTypes, jobs } from "@/data/jobs";
import type { JobCategory, JobType } from "@/types";
import { JobCard } from "./JobCard";

export function JobBoard() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<JobCategory | "All">("All");
  const [type, setType] = useState<JobType | "All">("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      if (category !== "All" && job.category !== category) return false;
      if (type !== "All" && job.type !== type) return false;
      if (!q) return true;
      return [job.title, job.location, job.summary]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [query, category, type]);

  return (
    <div>
      <div className="border-y-2 border-ink py-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist-400"
            />
            <input
              type="search"
              aria-label="Search jobs by title, location, or keyword"
              placeholder="Search by title, location, or keyword…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full border border-foam-200 bg-white py-3 pl-11 pr-4 text-sm placeholder:text-mist-400 focus:border-ink"
            />
          </div>
          <select
            aria-label="Filter by employment type"
            value={type}
            onChange={(e) => setType(e.target.value as JobType | "All")}
            className="border border-foam-200 bg-white px-4 py-3 text-sm"
          >
            <option value="All">All employment types</option>
            {jobTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div
          role="group"
          aria-label="Filter by category"
          className="mt-4 flex flex-wrap gap-2"
        >
          {(["All", ...jobCategories] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                category === c
                  ? "border-ink bg-ink text-foam-50"
                  : "border-foam-200 bg-white text-ink-soft hover:border-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p
        aria-live="polite"
        className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft"
      >
        Showing {filtered.length} open{" "}
        {filtered.length === 1 ? "position" : "positions"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-2 border-t border-foam-200">
          {filtered.map((job) => (
            <JobCard key={job.slug} job={job} />
          ))}
        </div>
      ) : (
        <div className="mt-4 flex flex-col items-center border border-dashed border-foam-200 bg-white px-6 py-16 text-center">
          <SearchX aria-hidden="true" className="h-10 w-10 text-mist-400" />
          <p className="mt-4 font-display text-xl font-semibold text-abyss-900">
            No positions match your search.
          </p>
          <p className="mt-1 max-w-md text-sm text-ink-soft">
            Try clearing a filter, or submit your resume anyway. We screen
            every application against new openings for a full year.
          </p>
        </div>
      )}
    </div>
  );
}
