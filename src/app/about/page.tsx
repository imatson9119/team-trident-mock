import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stat } from "@/components/ui/Stat";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Team Trident — the team you trust. Global staffing experience serving jobseekers and employers since 2006.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Team Trident. <span className="text-current-400">The team you trust.</span>
          </>
        }
        lede={`Established in Houston in ${site.founded}, we connect clients with skilled professionals across the globe — bringing nearly two decades of staffing experience to jobseekers and employers alike.`}
      >
        <ButtonLink href="/about/team" size="lg">
          Meet the team
        </ButtonLink>
        <ButtonLink href="/about/mission" size="lg" variant="onDark">
          Mission & values
        </ButtonLink>
      </PageHero>

      <section className="bg-foam-50">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Our story"
                title="Two veterans, one conviction"
                lede="Team Trident began with a simple observation: the offshore industry needed disciplined, technically trained people, and transitioning veterans needed a bridge into skilled careers. Two decades later, that founding insight has grown into a global staffing partner for offshore, energy, renewables, and aerospace — but the conviction hasn't changed. People come first."
              />
            </Reveal>
            <Reveal delay={120}>
              <div className="grid grid-cols-2 gap-8 rounded-xl border border-foam-200 bg-white p-10 shadow-lg shadow-abyss-900/5">
                <Stat onDark={false} value="2006" label="Founded in Houston, Texas" />
                <Stat onDark={false} value="2" label="Veteran co-founders" />
                <Stat onDark={false} value="4" label="Core industries served" />
                <Stat onDark={false} value="14+" label="Dedicated staff supporting every rotation" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-abyss-900">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
          <Reveal>
            <p className="eyebrow text-current-400">Our culture</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Our people are our strength.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-mist-300">
              We operate as partners, not vendors — putting the needs of our
              offshore team and our clients ahead of our own, because
              collaborative effort produces superior outcomes. SERVE your
              industry and reach your professional goals with Team Trident.
            </p>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="Get to know us better."
        lede="The mission, the values, and the fourteen people who make it all run."
      >
        <ButtonLink href="/about/mission" size="lg">
          Mission & values
        </ButtonLink>
        <ButtonLink href="/about/team" size="lg" variant="onDark">
          Our team
        </ButtonLink>
      </CTABand>
    </>
  );
}
