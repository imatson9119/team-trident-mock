import type { Metadata } from "next";
import { FaqPageLayout } from "@/components/ui/FaqPage";
import { offshoreFaq } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Offshore FAQ",
  description:
    "Rotations, benefits, living conditions, and everything else to expect from offshore life with Team Trident.",
};

export default function OffshoreFaqPage() {
  return (
    <FaqPageLayout
      title="Offshore FAQ"
      intro={offshoreFaq.intro}
      items={offshoreFaq.items}
      activeHref="/faq/offshore"
      ctaTitle="Think offshore life is for you?"
      ctaLede="Trainee pathways start with an application — no offshore experience required."
      ctaButton={{ label: "Browse offshore roles", href: "/jobs" }}
    />
  );
}
