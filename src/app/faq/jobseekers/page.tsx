import type { Metadata } from "next";
import { FaqPageLayout } from "@/components/ui/FaqPage";
import { jobseekerFaq } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Jobseeker FAQ",
  description:
    "Answers for professionals exploring their next role with Team Trident.",
};

export default function JobseekerFaqPage() {
  return (
    <FaqPageLayout
      title="Jobseeker FAQ"
      intro={jobseekerFaq.intro}
      items={jobseekerFaq.items}
      activeHref="/faq/jobseekers"
      ctaTitle="Ready to look at openings?"
      ctaLede="The job board is updated as roles open — and we keep every resume on file for a year."
      ctaButton={{ label: "View open positions", href: "/jobs" }}
    />
  );
}
