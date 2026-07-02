import type { Metadata } from "next";
import Link from "next/link";
import { Anchor, ArrowRight, Target, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "For Employers",
  description:
    "Recruitment, staffing, and offshore crewing services that put highly skilled people on your project — since 2006.",
};

const offerings = [
  {
    icon: Target,
    href: "/employers/recruiting",
    name: "Recruitment Services",
    blurb:
      "Direct placement search for permanent roles. We deliver a short list of pre-screened candidates, not a stack of resumes.",
  },
  {
    icon: Users,
    href: "/employers/staffing",
    name: "Staffing Services",
    blurb:
      "Contract and contract-to-hire professionals who scale with your project — specialized skills without permanent headcount.",
  },
  {
    icon: Anchor,
    href: "/employers/offshore",
    name: "Offshore Staffing",
    blurb:
      "Survival-trained, competency-certified subsea and marine crews, mobilized worldwide and backed by our training department.",
  },
];

export default function EmployersPage() {
  return (
    <>
      <PageHero
        eyebrow="For employers"
        title={
          <>
            Empowering industries with highly skilled{" "}
            <span className="text-current-400">people</span>.
          </>
        }
        lede={`Since ${site.founded}, Team Trident has supplied skilled personnel to demanding industries worldwide. An extensive network and a specialized recruiting approach mean you interview fewer candidates — and hire better ones.`}
      >
        <ButtonLink href="/contact" size="lg">
          Start a hiring conversation
        </ButtonLink>
      </PageHero>

      <section className="bg-foam-50">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="Three ways to hire"
            title="Choose the engagement that fits"
            lede="Permanent search, flexible staffing, or fully certified offshore crews — all held to the same vetting standard."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {offerings.map(({ icon: Icon, href, name, blurb }, i) => (
              <Reveal key={href} delay={i * 100} className="h-full">
                <Link
                  href={href}
                  className="group flex h-full flex-col rounded-xl border border-foam-200 bg-white p-8 shadow-lg shadow-abyss-900/5 transition-all duration-200 hover:border-current-500/50 motion-safe:hover:-translate-y-1"
                >
                  <span className="w-fit rounded-lg bg-current-500/10 p-3">
                    <Icon aria-hidden="true" className="h-7 w-7 text-current-700" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-abyss-900 group-hover:text-current-700">
                    {name}
                  </h3>
                  <p className="mt-3 flex-1 leading-relaxed text-ink-soft">
                    {blurb}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-current-700">
                    Explore {name.toLowerCase()}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Why Team Trident"
                title="Fewer resumes. Better hires."
                lede="Our recruiters specialize in industries where a bad hire costs far more than a slow one. Every candidate we present has already been screened for skills, certifications, and fit — so your team spends interview time only on people worth hiring."
              />
              <div className="mt-8 flex flex-wrap gap-4">
                <ButtonLink href="/faq/employers" variant="secondary">
                  Employer FAQ
                </ButtonLink>
                <ButtonLink href="/about/team" variant="ghost">
                  Meet the team
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="space-y-4">
                {[
                  {
                    k: "Industries",
                    v: "Offshore & subsea · Energy & renewables · Aerospace",
                  },
                  {
                    k: "Founded",
                    v: `${site.founded}, Houston, Texas — veteran-owned and led`,
                  },
                  {
                    k: "Reach",
                    v: "Active placements across the Americas, Africa, and beyond",
                  },
                  {
                    k: "Standard",
                    v: "Every placement vetted, certified, and performance-reviewed",
                  },
                ].map(({ k, v }) => (
                  <div
                    key={k}
                    className="rounded-xl border border-foam-200 bg-foam-50 px-6 py-4"
                  >
                    <p className="eyebrow text-current-700">{k}</p>
                    <p className="mt-1 font-medium text-abyss-900">{v}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand
        title="Tell us who you need."
        lede="Share the role, the project, and the timeline — we'll come back with a plan and a short list."
      >
        <ButtonLink href="/contact" size="lg">
          Contact sales
        </ButtonLink>
        <ButtonLink
          href={`mailto:${site.emails.sales}`}
          size="lg"
          variant="onDark"
        >
          {site.emails.sales}
        </ButtonLink>
      </CTABand>
    </>
  );
}
