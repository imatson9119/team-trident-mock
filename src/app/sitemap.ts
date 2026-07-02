import type { MetadataRoute } from "next";
import { jobs } from "@/data/jobs";
import { news } from "@/data/news";

export const dynamic = "force-static";

const BASE = `https://imatson9119.github.io${process.env.NEXT_BASE_PATH ?? ""}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/employers",
    "/employers/recruiting",
    "/employers/staffing",
    "/employers/offshore",
    "/jobseekers",
    "/jobseekers/veterans",
    "/jobs",
    "/about",
    "/about/mission",
    "/about/team",
    "/news",
    "/faq/employers",
    "/faq/jobseekers",
    "/faq/offshore",
    "/contact",
  ].map((path) => ({ url: `${BASE}${path}/` }));

  return [
    ...staticRoutes,
    ...jobs.map((job) => ({ url: `${BASE}/jobs/${job.slug}/` })),
    ...news.map((article) => ({ url: `${BASE}/news/${article.slug}/` })),
  ];
}
