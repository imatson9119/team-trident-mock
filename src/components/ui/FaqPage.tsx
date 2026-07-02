import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import type { FaqItem } from "@/types";

const tabs = [
  { label: "Employer FAQ", href: "/faq/employers" },
  { label: "Jobseeker FAQ", href: "/faq/jobseekers" },
  { label: "Offshore FAQ", href: "/faq/offshore" },
];

export function FaqPageLayout({
  title,
  intro,
  items,
  activeHref,
  ctaTitle,
  ctaLede,
  ctaButton,
}: {
  title: string;
  intro: string;
  items: FaqItem[];
  activeHref: string;
  ctaTitle: string;
  ctaLede: string;
  ctaButton: { label: string; href: string };
}) {
  return (
    <>
      <PageHero eyebrow="Frequently asked questions" title={title} lede={intro} />

      <section className="bg-foam-50">
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
          <nav aria-label="FAQ sections" className="mb-10 flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={tab.href === activeHref ? "page" : undefined}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  tab.href === activeHref
                    ? "border-current-500 bg-current-500 text-white"
                    : "border-foam-200 bg-white text-ink-soft hover:border-current-500/50"
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </nav>
          <Accordion items={items} />
        </div>
      </section>

      <CTABand title={ctaTitle} lede={ctaLede}>
        <ButtonLink href={ctaButton.href} size="lg">
          {ctaButton.label}
        </ButtonLink>
        <ButtonLink href="/contact" size="lg" variant="onDark">
          Ask us directly
        </ButtonLink>
      </CTABand>
    </>
  );
}
