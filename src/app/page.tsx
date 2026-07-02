import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ChartGrid } from "@/components/brand/ChartGrid";
import { SonarRings } from "@/components/brand/SonarRings";
import { ButtonLink } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stat } from "@/components/ui/Stat";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { testimonials } from "@/data/testimonials";

const sectors = [
  "Offshore & Subsea",
  "Marine Operations",
  "Energy & Industrial",
  "Wind & Solar",
  "Aerospace & Aviation",
  "Technical Leadership",
];

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <ChartGrid contours />
        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-16 md:pt-28 md:pb-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1 className="text-[clamp(3rem,8vw,6.5rem)] text-foam-50">
                Skilled people for the{" "}
                <span className="text-brass-400">hardest working</span>{" "}
                environments on earth.
              </h1>
              <p className="mt-8 max-w-xl border-l border-foam-50/25 pl-5 text-lg leading-relaxed text-mist-300">
                For nearly two decades, companies have trusted Team Trident to
                put highly skilled professionals on subsea spreads, offshore
                platforms, fabrication yards, and flight lines worldwide.
              </p>
            </div>
            <div className="self-end lg:col-span-4">
              <dl className="border-t border-foam-50/25 font-mono text-xs text-mist-300">
                {[
                  { k: "EST.", v: String(site.founded) },
                  { k: "BASE", v: "Katy, Texas" },
                  { k: "STATUS", v: "Veteran-owned & led" },
                  {
                    k: "AFFIL.",
                    v: site.affiliations.map((a) => a.abbr).join(" · "),
                  },
                ].map(({ k, v }) => (
                  <div
                    key={k}
                    className="flex justify-between gap-4 border-b border-foam-50/15 py-2.5"
                  >
                    <dt className="tracking-[0.18em]">{k}</dt>
                    <dd className="text-right text-foam-50">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Select your path */}
          <div className="mt-16 grid border-t-2 border-foam-50 sm:grid-cols-2">
            <Link
              href="/employers"
              className="group flex items-center justify-between gap-6 border-b border-foam-50/25 py-7 pr-6 transition-colors hover:bg-foam-50/5 sm:border-b-0 sm:border-r"
            >
              <span>
                <span className="block font-display text-3xl font-bold uppercase text-foam-50 sm:text-4xl">
                  I need to hire
                </span>
                <span className="mt-1 block text-sm text-mist-300">
                  Recruitment, staffing, and offshore crews
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="h-8 w-8 shrink-0 text-brass-400 transition-transform group-hover:translate-x-2"
              />
            </Link>
            <Link
              href="/jobseekers"
              className="group flex items-center justify-between gap-6 py-7 transition-colors hover:bg-foam-50/5 sm:pl-6"
            >
              <span>
                <span className="block font-display text-3xl font-bold uppercase text-foam-50 sm:text-4xl">
                  I&apos;m seeking work
                </span>
                <span className="mt-1 block text-sm text-mist-300">
                  Careers offshore, in energy, and in aerospace
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="h-8 w-8 shrink-0 text-brass-400 transition-transform group-hover:translate-x-2"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Sectors ticker ---------- */}
      <section className="border-b border-ink/20 bg-foam-100">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
            <span className="text-brass-600">Sectors</span>
            {sectors.map((sector) => (
              <span key={sector} className="flex items-center gap-3">
                <span aria-hidden="true" className="text-foam-200">
                  /
                </span>
                {sector}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* ---------- The team you trust ---------- */}
      <section className="bg-foam-50">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow text-ink-soft">The team you trust</p>
              <h2 className="mt-5 text-4xl text-abyss-900 sm:text-5xl">
                Nearly 20 years of putting the right people in the hardest
                places.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                Since {site.founded}, we&apos;ve connected employers with
                professionals who thrive where others struggle. We&apos;d
                rather make one right placement than ten fast ones, and our
                clients keep coming back because of it.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/about">Our story</ButtonLink>
                <ButtonLink href="/about/mission" variant="secondary">
                  Mission & values
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={100} className="self-end lg:col-span-4 lg:col-start-9">
              <div className="grid grid-cols-2 gap-x-8 gap-y-10">
                <Stat onDark={false} value="2006" label="Founded / Houston" />
                <Stat onDark={false} value="4" label="Continents crewed" />
                <Stat onDark={false} value="28/28" label="Typical rotation" />
                <Stat onDark={false} value="100%" label="Vetted & certified" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Services index ---------- */}
      <section className="bg-foam-50">
        <div className="mx-auto max-w-7xl px-6 pb-20 md:pb-24">
          <SectionHeading
            eyebrow="What we do"
            title="Staffing built for demanding industries"
            lede="Four ways we deliver skilled people. Pick the one that matches your need, or ask and we'll recommend the right fit."
          />
          <div className="mt-10 border-t border-foam-200">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={i * 60}>
                <Link
                  href={service.href}
                  className="group grid items-baseline gap-2 border-b border-foam-200 py-6 transition-colors hover:bg-foam-100 md:grid-cols-12 md:gap-6"
                >
                  <h3 className="font-display text-2xl font-bold uppercase text-abyss-900 group-hover:text-brass-600 md:col-span-4 md:text-3xl">
                    {service.name}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass-600 md:col-span-3">
                    {service.tagline}
                  </p>
                  <p className="text-sm leading-relaxed text-ink-soft md:col-span-4">
                    {service.description}
                  </p>
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden h-6 w-6 justify-self-end text-brass-600 transition-transform group-hover:translate-x-1 md:col-span-1 md:block"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="relative overflow-hidden bg-abyss-900">
        <ChartGrid />
        <SonarRings className="-right-40 -top-40" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-24">
          <SectionHeading
            onDark
            eyebrow="On the record"
            title="Client results"
            lede="Outcomes reported by employers who put us head-to-head with much larger firms."
          />
          <div className="mt-14 grid gap-10 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.attribution + t.org} delay={i * 80} className="h-full">
                <TestimonialCard t={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <CTABand
        title="Select your path."
        lede="Hiring for a demanding project, or looking for your next role? Either way, you'll talk to a person who knows the work."
      >
        <ButtonLink href="/contact" size="lg">
          Need to hire
        </ButtonLink>
        <ButtonLink href="/jobs" size="lg" variant="onDark">
          Seeking work
        </ButtonLink>
      </CTABand>
    </>
  );
}
