import type { Metadata } from "next";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { team, teamGroups } from "@/data/team";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the leadership, operations, and administration team behind every Team Trident placement.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our team"
        title="The people behind the placements."
        lede="Recruiters, coordinators, and support staff who know every client and every crew member by name. This is who answers when you call."
      />

      {teamGroups.map((group, groupIndex) => {
        const members = team.filter((member) => member.group === group);
        return (
          <section
            key={group}
            className={groupIndex % 2 === 0 ? "bg-foam-50" : "bg-white"}
          >
            <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
              <h2 className="eyebrow text-current-700">{group}</h2>
              <div
                className={`mt-8 grid gap-6 sm:grid-cols-2 ${
                  group === "Leadership" ? "lg:grid-cols-2" : "lg:grid-cols-3"
                }`}
              >
                {members.map((member, i) => (
                  <Reveal key={member.name} delay={i * 60} className="h-full">
                    <div className="flex h-full flex-col rounded-xl border border-foam-200 bg-white p-7 shadow-lg shadow-abyss-900/5">
                      <div className="flex items-center gap-4">
                        <Avatar
                          name={member.name}
                          size={group === "Leadership" ? "lg" : "md"}
                        />
                        <div>
                          <h3 className="text-lg font-bold text-abyss-900">
                            {member.name}
                          </h3>
                          <p className="text-sm font-medium text-current-700">
                            {member.role}
                          </p>
                        </div>
                      </div>
                      {member.veteranBranch && (
                        <div className="mt-4">
                          <Badge tone="brass">
                            {member.veteranBranch} veteran
                          </Badge>
                        </div>
                      )}
                      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                        {member.bio}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <CTABand
        title="Put this team to work for you."
        lede="Whether you're hiring or job-hunting, you'll work with a real person on this page."
      >
        <ButtonLink href="/contact" size="lg">
          Get in touch
        </ButtonLink>
        <ButtonLink href="/jobs" size="lg" variant="onDark">
          See open positions
        </ButtonLink>
      </CTABand>
    </>
  );
}
