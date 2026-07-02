import type { Metadata } from "next";
import { Award, Globe2, LifeBuoy, Languages } from "lucide-react";
import { HireForm } from "@/components/forms/HireForm";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Offshore Staffing",
  description:
    "Survival-trained, competency-certified offshore and subsea personnel for construction, marine operations, and offshore engineering worldwide.",
};

const assurances = [
  {
    icon: LifeBuoy,
    title: "Survival-trained & certified",
    text: "Every offshore professional completes required survival training, holds current competency certificates, and passes our vetting before mobilization.",
  },
  {
    icon: Award,
    title: "Reputation over volume",
    text: "Performance reviews follow every assignment. Our training department manages ongoing recertification, backed by ISNetworld membership and equivalent international programs.",
  },
  {
    icon: Languages,
    title: "Clear communication",
    text: "All non-U.S. personnel are native English speakers or fully bilingual — because clarity on deck is a safety system, not a nicety.",
  },
  {
    icon: Globe2,
    title: "Global mobilization",
    text: "From the Gulf of Mexico to West Africa and South America, we move certified crews to where the work is.",
  },
];

export default function OffshorePage() {
  return (
    <>
      <PageHero
        eyebrow="Offshore staffing"
        title={
          <>
            Certified crews for subsea and{" "}
            <span className="text-current-400">offshore</span> operations.
          </>
        }
        lede={`Since ${site.founded}, Team Trident has been a premier provider of highly skilled offshore and subsea personnel — supplying talent for subsea construction, marine operations, and offshore engineering worldwide.`}
      >
        <ButtonLink href="#hire" size="lg">
          Crew your project
        </ButtonLink>
        <ButtonLink href="/faq/offshore" size="lg" variant="onDark">
          Offshore FAQ
        </ButtonLink>
      </PageHero>

      {/* Assurances */}
      <section className="bg-foam-50">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="The Trident standard"
            title="Vetted before they ever see a vessel"
            lede="Offshore work punishes shortcuts. Every crew member we mobilize is trained, certified, and accountable."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {assurances.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 80} className="h-full">
                <Card className="h-full">
                  <div className="flex items-start gap-4">
                    <span className="shrink-0 rounded-lg bg-current-500/10 p-3">
                      <Icon aria-hidden="true" className="h-6 w-6 text-current-700" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-abyss-900">{title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        {text}
                      </p>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Ocean */}
      <section className="relative overflow-hidden bg-abyss-900">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow text-current-400">
                Team Ocean · Emerging markets division
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                Building local workforces in the world&apos;s newest energy
                frontiers.
              </h2>
              <p className="mt-6 leading-relaxed text-mist-300">
                Team Ocean identifies, trains, and deploys skilled technicians
                in emerging markets, partnering with major energy companies on
                subsea construction projects. Crews are developed to IMCA
                competency standards — and the goal is local content
                leadership, not fly-in dependence.
              </p>
              <ul className="mt-8 flex flex-wrap gap-3">
                {site.teamOceanMarkets.map((market) => (
                  <li
                    key={market}
                    className="rounded-full border border-current-400/40 px-4 py-1.5 text-sm font-medium text-current-300"
                  >
                    {market}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120}>
              <div className="rounded-xl border border-abyss-700 bg-abyss-800 p-8">
                <h3 className="eyebrow text-current-400">
                  Professional affiliations
                </h3>
                <ul className="mt-6 space-y-4">
                  {site.affiliations.map((a) => (
                    <li key={a.abbr} className="flex items-center gap-4">
                      <span className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg border border-abyss-700 bg-abyss-900 font-mono text-sm font-medium text-current-300">
                        {a.abbr}
                      </span>
                      <span className="text-sm text-mist-300">{a.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Hire form */}
      <section id="hire" className="bg-white scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid items-start gap-14 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Get started"
                title="Crew your next campaign"
                lede="Tell us the project, vessel schedule, and competencies you need. We'll respond with certified crew availability and a mobilization plan."
              />
            </Reveal>
            <Reveal delay={120}>
              <Card>
                <HireForm heading="Hire offshore personnel" cta="Request crew availability" />
              </Card>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
