import type { Metadata } from "next";
import { CalendarClock, Repeat } from "lucide-react";
import { HireForm } from "@/components/forms/HireForm";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Staffing Services",
  description:
    "Contract and contract-to-hire staffing: top-skilled talent on demand, with the flexibility your project schedule requires.",
};

export default function StaffingPage() {
  return (
    <>
      <PageHero
        eyebrow="Staffing services"
        title="Top-skilled talent, on demand."
        lede="Specialized recruitment that connects your company with skilled professionals when the project needs them — efficient, quality-first, and personal to your workforce plan."
      >
        <ButtonLink href="#contract" size="lg">
          Contract someone
        </ButtonLink>
        <ButtonLink href="/faq/employers" size="lg" variant="onDark">
          Staffing FAQ
        </ButtonLink>
      </PageHero>

      {/* Offerings */}
      <section className="bg-foam-50">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="Two engagement models"
            title="Flexibility, with an option to keep"
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal className="h-full">
              <Card className="h-full">
                <span className="w-fit rounded-lg bg-current-500/10 p-3 inline-block">
                  <CalendarClock aria-hidden="true" className="h-7 w-7 text-current-700" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-abyss-900">
                  Contract services
                </h3>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  Temporary, specialized expertise without a permanent hiring
                  commitment. Ideal when a project demands niche skills for a
                  defined window, or when market cycles call for a workforce
                  that can flex with demand.
                </p>
              </Card>
            </Reveal>
            <Reveal delay={100} className="h-full">
              <Card className="h-full">
                <span className="w-fit rounded-lg bg-current-500/10 p-3 inline-block">
                  <Repeat aria-hidden="true" className="h-7 w-7 text-current-700" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-abyss-900">
                  Contract-to-hire
                </h3>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  Start with a temporary engagement, convert to permanent when
                  it works. You evaluate real performance and culture fit on
                  the job before making a long-term commitment — and the
                  professional gets the same chance to choose you.
                </p>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Case study */}
      <section className="relative overflow-hidden bg-abyss-900">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
          <Reveal>
            <p className="eyebrow text-current-400">Case study</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Staying flexible through the downturn
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-mist-300">
              When oil prices collapsed between 2014 and 2018, a Gulf of
              Mexico subsea construction company faced an impossible choice:
              carry a full crew through idle months or lose hard-won
              capability. Our contract staffing model gave them a third
              option — skilled personnel who scaled up for campaigns and
              stood down between them. The company kept its capability, its
              people kept working, and when the market recovered they were
              first out of the gate.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contract form */}
      <section id="contract" className="bg-white scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid items-start gap-14 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Get started"
                title="Need skilled people next month, not next quarter?"
                lede="Tell us how to reach you. We'll scope the roles, check our portfolio of proven professionals, and come back with availability."
              />
            </Reveal>
            <Reveal delay={120}>
              <Card>
                <HireForm heading="Contract someone" cta="Request availability" />
              </Card>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
