import type { Metadata } from "next";
import { JobBoard } from "@/components/jobs/JobBoard";
import { ButtonLink } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Open Positions",
  description:
    "Search open positions offshore, in energy and renewables, and in aerospace. Review full job descriptions and apply instantly.",
};

export default function JobsPage() {
  return (
    <>
      <PageHero
        eyebrow="Job board"
        title="Find your next position."
        lede="Search for roles that match your skillset, review the full description, and apply instantly. Don't see a fit today? Submit your resume anyway — we keep every application on file for one year and screen it against new openings."
      />

      <section className="bg-foam-50">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <JobBoard />
        </div>
      </section>

      <CTABand
        title="Nothing matching today?"
        lede={`Openings change constantly. Email your resume to ${site.emails.jobs} and our recruiters will screen it against every new role for the next twelve months.`}
      >
        <ButtonLink href={`mailto:${site.emails.jobs}`} size="lg">
          Email your resume
        </ButtonLink>
        <ButtonLink href="/contact" size="lg" variant="onDark">
          Chat with a career counselor
        </ButtonLink>
      </CTABand>
    </>
  );
}
