import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { HireForm } from "@/components/forms/HireForm";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stat } from "@/components/ui/Stat";

export const metadata: Metadata = {
  title: "Recruitment Services",
  description:
    "Direct placement recruitment: we locate, evaluate, and deliver top-tier candidates for your hardest-to-fill permanent roles.",
};

const steps = [
  {
    title: "Understand the brief",
    text: "We listen first — role, project context, team culture, and what a great hire actually looks like for you.",
  },
  {
    title: "Search & screen",
    text: "Advanced sourcing tools plus two decades of market knowledge surface candidates; rigorous screening removes the rest.",
  },
  {
    title: "Present a short list",
    text: "You receive a handful of genuinely qualified candidates — pre-vetted for skills, certifications, and fit.",
  },
  {
    title: "Support the hire",
    text: "We coordinate interviews, references, and offers, staying involved until your new hire is on board and delivering.",
  },
];

export default function RecruitingPage() {
  return (
    <>
      <PageHero
        eyebrow="Recruitment services"
        title="We take the work out of recruiting."
        lede="Finding the right professional for a demanding role is hard. Our specialized recruiting team streamlines the process — locating, evaluating, and delivering top-tier candidates so you can focus on the project."
      >
        <ButtonLink href="#hire" size="lg">
          Hire someone
        </ButtonLink>
        <ButtonLink href="/faq/employers" size="lg" variant="onDark">
          Direct placement FAQ
        </ButtonLink>
      </PageHero>

      {/* Process */}
      <section className="bg-foam-50">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <SectionHeading
            eyebrow="Our approach"
            title="A search process built on listening"
            lede="Advanced tools find candidates. Understanding your project is what finds the right one."
          />
          <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 90} className="h-full">
                <li className="flex h-full flex-col rounded-xl border border-foam-200 bg-white p-7 shadow-lg shadow-abyss-900/5">
                  <span className="font-mono text-sm text-brass-600">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-abyss-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {step.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Case study */}
      <section className="relative overflow-hidden bg-abyss-900">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow text-current-400">Success story</p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                Four candidates. Three finalists. Two offers.
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-mist-300">
                <p>
                  In early 2023, a major investment group engaged us for a
                  landmark clean-energy project: transmitting 1,250 megawatts
                  of Canadian hydropower 339 miles to New York City by way of
                  Lake Champlain and the Hudson River.
                </p>
                <p>
                  Two large national firms were already competing on the same
                  search. They flooded the client with more than twenty
                  resumes. We listened to the brief and submitted four
                  pre-screened candidates.
                </p>
                <p>
                  Three of our four advanced to final interviews — the other
                  firms placed one finalist between them — and two of our
                  candidates received offers. The client&apos;s senior vice
                  president told us we&apos;d listened carefully, exceeded
                  expectations, and saved the team significant time. The
                  partnership continues today.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="grid grid-cols-2 gap-8 rounded-xl border border-abyss-700 bg-abyss-800 p-10">
                <Stat value="1,250" label="Megawatts of clean hydropower" />
                <Stat value="339 mi" label="Transmission route to NYC" />
                <Stat value="3 of 4" label="Our candidates reaching final interviews" />
                <Stat value="2" label="Offers extended to our candidates" />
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
                title="Ready to make your next great hire?"
                lede="Leave your details and a recruiting expert will reach out to scope the search — no obligation, no resume flood."
              />
              <ul className="mt-8 space-y-3">
                {[
                  "A short list, not a stack of resumes",
                  "Candidates pre-screened for skills and certifications",
                  "Progress updates at every stage of the search",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-ink-soft">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-current-500"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120}>
              <Card>
                <HireForm heading="Hire someone" cta="Meet with a recruiting expert" />
              </Card>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
