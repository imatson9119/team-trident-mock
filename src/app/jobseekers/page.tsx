import type { Metadata } from "next";
import { Compass, GraduationCap, HeartHandshake } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "For Jobseekers",
  description:
    "Spearhead your job search with a recruiting team that learns your skills and matches you to quality roles offshore, in energy, and in aerospace.",
};

const supports = [
  {
    icon: Compass,
    title: "Tailored placement",
    text: "We invest time in learning your abilities and goals, then match you to roles where you'll actually thrive — not just the first open seat.",
  },
  {
    icon: GraduationCap,
    title: "Specialized resources",
    text: "Training programs and industry guidance keep your skills and certifications current as the industry evolves.",
  },
  {
    icon: HeartHandshake,
    title: "A team in your corner",
    text: "From first application through every rotation, you have coordinators and recruiters who know your name and answer the phone.",
  },
];

export default function JobseekersPage() {
  return (
    <>
      <PageHero
        eyebrow="For jobseekers"
        title={
          <>
            Spearhead your <span className="text-current-400">job search</span>.
          </>
        }
        lede="We're a recruitment agency that starts with you — your capabilities, your goals, your next step — and matches them with quality positions in your field."
      >
        <ButtonLink href="/jobs" size="lg">
          View open positions
        </ButtonLink>
        <ButtonLink href="/jobseekers/veterans" size="lg" variant="onDark">
          Military & veterans
        </ButtonLink>
      </PageHero>

      <section className="bg-foam-50">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="How we support you"
            title="More than a job board"
            lede="A placement should launch a career, not just fill a slot. Here's what working with us looks like."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {supports.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 100} className="h-full">
                <Card className="h-full">
                  <span className="w-fit rounded-lg bg-current-500/10 p-3 inline-block">
                    <Icon aria-hidden="true" className="h-7 w-7 text-current-700" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-abyss-900">{title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{text}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="What are you waiting for?"
        lede={`Browse the board, or send your resume to ${site.emails.jobs} — we screen every application against new openings for a full year.`}
      >
        <ButtonLink href="/jobs" size="lg">
          Apply now
        </ButtonLink>
        <ButtonLink href="/faq/jobseekers" size="lg" variant="onDark">
          Jobseeker FAQ
        </ButtonLink>
      </CTABand>
    </>
  );
}
