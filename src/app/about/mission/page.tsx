import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Mission & Values",
  description:
    "Empowering our world with highly skilled people — the mission, vision, and S.E.R.V.E. values that guide Team Trident.",
};

const values = [
  {
    letter: "S",
    name: "Service",
    text: "We put the needs of others first and treat people with dignity, everywhere we operate.",
  },
  {
    letter: "E",
    name: "Excellence",
    text: "We pursue recognized superiority — in the quality of our people and the results they deliver.",
  },
  {
    letter: "R",
    name: "Responsibility",
    text: "We keep our commitments and leave every project, team, and place better than we found it.",
  },
  {
    letter: "V",
    name: "Versatility",
    text: "We stay flexible and respond with empathy when circumstances — or people — need us to adapt.",
  },
  {
    letter: "E",
    name: "Ethical conduct",
    text: "We operate transparently and build trust through integrity, in every market we serve.",
  },
];

export default function MissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Mission & values"
        title={
          <>
            Empowering our world with highly skilled{" "}
            <span className="text-current-400">people</span>.
          </>
        }
        lede="That's our mission — and it has been since 2006, when we began recruiting U.S. military veterans into offshore and subsea construction careers. Rigorous selection and training turn potential into professionals; professionals power the industries the world depends on."
      />

      <section className="bg-foam-50">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
          <Reveal>
            <p className="eyebrow text-current-700">Our vision</p>
            <blockquote className="mt-6 text-2xl font-bold leading-snug text-abyss-900 sm:text-3xl font-display">
              &ldquo;Serve everyone with excellence by honoring Christ in all
              we do.&rdquo;
            </blockquote>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Our vision holds us to exceptional service and ethical
              accountability — to clients, to our offshore team, and to the
              communities where we work.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="Core values"
            title={
              <>
                We <span className="text-current-700">S.E.R.V.E.</span>
              </>
            }
            lede="Five values, one word. They shape every placement we make and every relationship we keep."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {values.map((value, i) => (
              <Reveal key={value.name} delay={i * 80} className="h-full">
                <div className="flex h-full flex-col rounded-xl border border-foam-200 bg-white p-6 text-center shadow-lg shadow-abyss-900/5">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-abyss-900 font-display text-2xl font-bold text-current-400">
                    {value.letter}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-abyss-900">
                    {value.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {value.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Values are proven in practice."
        lede="Work with the team that holds itself to them — as a client or as a colleague."
      >
        <ButtonLink href="/contact" size="lg">
          Partner with us
        </ButtonLink>
        <ButtonLink href="/jobs" size="lg" variant="onDark">
          Join the team
        </ButtonLink>
      </CTABand>
    </>
  );
}
