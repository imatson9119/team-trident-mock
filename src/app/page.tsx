import Link from "next/link";
import {
  Anchor,
  ArrowRight,
  Briefcase,
  Factory,
  Plane,
  Shield,
  Sun,
  Target,
  UserSearch,
  Users,
  Wind,
} from "lucide-react";
import { DepthGradient } from "@/components/brand/DepthGradient";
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

const serviceIcons: Record<string, typeof Target> = {
  target: Target,
  users: Users,
  anchor: Anchor,
  shield: Shield,
};

const sectors = [
  { icon: Anchor, label: "Offshore & Subsea" },
  { icon: Sun, label: "Solar" },
  { icon: Wind, label: "Wind & Renewables" },
  { icon: Plane, label: "Aerospace & Aviation" },
  { icon: Factory, label: "Energy & Industrial" },
  { icon: Briefcase, label: "Technical Leadership" },
];

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <DepthGradient />
        <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-24 md:pt-36 md:pb-32">
          <p className="eyebrow text-current-400">
            Est. {site.founded} · Katy, Texas · Veteran-owned
          </p>
          <h1 className="mt-5 max-w-4xl text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.05] text-white">
            Skilled people for the world&apos;s{" "}
            <span className="text-current-400">hardest working</span>{" "}
            environments.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist-300">
            For nearly two decades, companies have trusted Team Trident to
            deliver highly skilled professionals to the most challenging work
            environments on the planet — offshore, subsea, and beyond.
          </p>

          {/* Select your path */}
          <div className="mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
            <Link
              href="/employers"
              className="group rounded-xl border border-abyss-700 bg-abyss-800/80 p-6 backdrop-blur transition-all duration-200 hover:border-current-400/60 motion-safe:hover:-translate-y-1"
            >
              <UserSearch aria-hidden="true" className="h-8 w-8 text-brass-500" />
              <p className="mt-4 font-display text-xl font-bold text-white">
                I need to hire
              </p>
              <p className="mt-1 text-sm text-mist-300">
                Recruitment, staffing, and offshore crews for your next
                project.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-current-300">
                For employers
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
            <Link
              href="/jobseekers"
              className="group rounded-xl border border-abyss-700 bg-abyss-800/80 p-6 backdrop-blur transition-all duration-200 hover:border-current-400/60 motion-safe:hover:-translate-y-1"
            >
              <Briefcase aria-hidden="true" className="h-8 w-8 text-brass-500" />
              <p className="mt-4 font-display text-xl font-bold text-white">
                I&apos;m seeking employment
              </p>
              <p className="mt-1 text-sm text-mist-300">
                Careers offshore, in energy and renewables, and in aerospace.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-current-300">
                For jobseekers
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Sectors strip ---------- */}
      <section className="border-b border-foam-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {sectors.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 text-sm font-medium text-ink-soft"
              >
                <span className="rounded-lg bg-current-500/10 p-2">
                  <Icon aria-hidden="true" className="h-5 w-5 text-current-700" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- The team you trust ---------- */}
      <section className="bg-foam-50">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow text-current-700">The team you trust</p>
              <h2 className="mt-3 text-3xl font-bold text-abyss-900 sm:text-4xl">
                Nearly 20 years of putting the right people in the hardest
                places.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                Since {site.founded}, we&apos;ve connected employers with
                professionals who thrive where others struggle — subsea
                construction spreads, offshore platforms, fabrication yards,
                and flight lines. We&apos;d rather make one right placement
                than ten fast ones, and our clients keep coming back because
                of it.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <ButtonLink href="/about">Our story</ButtonLink>
                <ButtonLink href="/about/mission" variant="secondary">
                  Mission & values
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="relative overflow-hidden rounded-xl">
                <DepthGradient />
                <SonarRings className="-right-32 -top-32" />
                <div className="relative grid grid-cols-2 gap-8 p-10 sm:p-12">
                  <Stat value="2006" label="Founded in Houston by two veterans" />
                  <Stat value="4" label="Continents with active placements" />
                  <Stat value="28/28" label="Typical offshore rotation we crew" />
                  <Stat value="100%" label="Placements vetted & certified" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="What we do"
            title="Staffing built for demanding industries"
            lede="Four ways we deliver skilled people — pick the one that matches your need, or let us recommend the right fit."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => {
              const Icon = serviceIcons[service.icon] ?? Target;
              return (
                <Reveal key={service.slug} delay={i * 90} className="h-full">
                  <Link
                    href={service.href}
                    className="group flex h-full flex-col rounded-xl border border-foam-200 bg-white p-7 shadow-lg shadow-abyss-900/5 transition-all duration-200 hover:border-current-500/50 motion-safe:hover:-translate-y-1"
                  >
                    <span className="w-fit rounded-lg bg-current-500/10 p-3">
                      <Icon aria-hidden="true" className="h-6 w-6 text-current-700" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-abyss-900 group-hover:text-current-700">
                      {service.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-brass-600">
                      {service.tagline}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                      {service.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-current-700">
                      Learn more
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="relative overflow-hidden bg-abyss-900">
        <DepthGradient waves={false} />
        <SonarRings className="-left-48 top-1/2 -translate-y-1/2" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
          <SectionHeading
            onDark
            eyebrow="Client results"
            title="Don't take our word for it"
            lede="Real outcomes from employers who put us head-to-head with bigger firms."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.attribution + t.org} delay={i * 100} className="h-full">
                <TestimonialCard t={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <CTABand
        title="Select your path."
        lede="Whether you're hiring for a demanding project or looking for your next career move, the conversation starts here."
      >
        <ButtonLink href="/contact" size="lg">
          Need to hire
        </ButtonLink>
        <ButtonLink href="/jobs" size="lg" variant="onDark">
          Seeking employment
        </ButtonLink>
      </CTABand>
    </>
  );
}
