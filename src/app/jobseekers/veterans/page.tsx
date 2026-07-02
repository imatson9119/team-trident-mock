import type { Metadata } from "next";
import { Anchor, Medal, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SonarRings } from "@/components/brand/SonarRings";
import { Stat } from "@/components/ui/Stat";

export const metadata: Metadata = {
  title: "Military & Veteran Recruitment",
  description:
    "Veteran-owned and values-driven: we bridge the gap between military service and skilled civilian careers offshore and beyond.",
};

const strengths = [
  {
    icon: ShieldCheck,
    title: "Discipline",
    text: "Formal technical training and a standard of professional excellence that transfers directly to offshore and industrial work.",
  },
  {
    icon: Medal,
    title: "Leadership",
    text: "Veterans arrive knowing how to lead crews, follow procedures, and hold a standard under pressure.",
  },
  {
    icon: Anchor,
    title: "Problem-solving",
    text: "When conditions change at sea, the ability to adapt calmly is what keeps projects — and people — safe.",
  },
];

export default function VeteransPage() {
  return (
    <>
      <PageHero
        eyebrow="Military & veteran recruitment"
        title={
          <>
            Veteran-owned. <span className="text-current-400">Values-driven.</span>
          </>
        }
        lede="Team Trident was founded in 2006 by Marine Corps veteran Rod Long and Navy veteran Rick Restivo to bridge military personnel into offshore energy and subsea construction careers. We are veterans assisting veterans — helping you translate your service into your next profession."
      >
        <ButtonLink href="/jobs" size="lg">
          Apply here
        </ButtonLink>
        <ButtonLink href="/faq/offshore" size="lg" variant="onDark">
          Offshore FAQ
        </ButtonLink>
      </PageHero>

      <section className="bg-foam-50">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="Why veterans excel here"
            title="Your service is a qualification"
            lede="The qualities the military builds — discipline, leadership, and problem-solving — are exactly what the industries we serve need most."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {strengths.map(({ icon: Icon, title, text }, i) => (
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

      <section className="relative overflow-hidden bg-abyss-900">
        <SonarRings className="-right-40 -top-40" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow text-current-400">Our commitment</p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                A culture built by people who served.
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-mist-300">
                <p>
                  Transitioning out of the armed forces is disorienting — your
                  skills are world-class, but the map to a civilian career is
                  missing. That&apos;s the gap we were founded to close.
                </p>
                <p>
                  We prioritize veterans with formal technical training,
                  support reservists by planning rotations around drill
                  commitments, and build workplaces where every veteran is
                  treated with dignity and given room to grow professionally.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="grid grid-cols-2 gap-8 rounded-xl border border-abyss-700 bg-abyss-800 p-10">
                <Stat value="2006" label="Founded by a Marine and a Sailor" />
                <Stat value="100s" label="Veterans placed into skilled careers" />
                <Stat value="Reservist" label="Drill schedules protected in rotation planning" />
                <Stat value="1 team" label="Veterans assisting veterans, start to finish" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand
        title="Your next mission starts here."
        lede="Bring your DD-214 and your work ethic — we'll help with the rest."
      >
        <ButtonLink href="/jobs" size="lg">
          Browse open positions
        </ButtonLink>
        <ButtonLink href="/contact" size="lg" variant="onDark">
          Talk to a recruiter
        </ButtonLink>
      </CTABand>
    </>
  );
}
