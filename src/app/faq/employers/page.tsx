import type { Metadata } from "next";
import { FaqPageLayout } from "@/components/ui/FaqPage";
import { employerFaq } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Employer FAQ",
  description:
    "Answers for companies considering direct placement or staffing support from Team Trident.",
};

export default function EmployerFaqPage() {
  return (
    <FaqPageLayout
      title="Employer FAQ"
      intro={employerFaq.intro}
      items={employerFaq.items}
      activeHref="/faq/employers"
      ctaTitle="Still have questions?"
      ctaLede="A recruiting expert can walk you through the process in fifteen minutes."
      ctaButton={{ label: "Talk to a recruiter", href: "/contact" }}
    />
  );
}
