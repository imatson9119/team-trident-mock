import type { Metadata } from "next";
import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Card } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { FacebookIcon, LinkedInIcon } from "@/components/brand/SocialIcons";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach the Team Trident office in Katy, Texas — for employers, jobseekers, and general questions.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk."
        lede="Hiring for a project, hunting for a role, or just have a question — the right person on our team will get back to you quickly."
      />

      <section className="bg-foam-50">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="grid items-start gap-12 lg:grid-cols-5">
            <Reveal className="lg:col-span-2">
              <div className="space-y-6">
                <Card>
                  <h2 className="text-xl font-bold text-abyss-900">
                    Office & direct lines
                  </h2>
                  <ul className="mt-5 space-y-4 text-sm text-ink-soft">
                    <li className="flex items-start gap-3">
                      <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-current-700" />
                      <span>
                        {site.address.street}
                        <br />
                        {site.address.city}, {site.address.state}{" "}
                        {site.address.zip}
                      </span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Phone aria-hidden="true" className="h-5 w-5 shrink-0 text-current-700" />
                      <a href={site.phoneHref} className="hover:text-current-700">
                        {site.phone}
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <Printer aria-hidden="true" className="h-5 w-5 shrink-0 text-current-700" />
                      <span>Fax {site.fax}</span>
                    </li>
                  </ul>
                </Card>

                <Card>
                  <h2 className="text-xl font-bold text-abyss-900">Email us</h2>
                  <ul className="mt-5 space-y-4 text-sm">
                    <li className="flex items-center gap-3">
                      <Mail aria-hidden="true" className="h-5 w-5 shrink-0 text-current-700" />
                      <span>
                        <a
                          href={`mailto:${site.emails.sales}`}
                          className="font-medium text-abyss-900 hover:text-current-700"
                        >
                          {site.emails.sales}
                        </a>
                        <span className="block text-xs text-ink-soft">
                          Employers & new business
                        </span>
                      </span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Mail aria-hidden="true" className="h-5 w-5 shrink-0 text-current-700" />
                      <span>
                        <a
                          href={`mailto:${site.emails.jobs}`}
                          className="font-medium text-abyss-900 hover:text-current-700"
                        >
                          {site.emails.jobs}
                        </a>
                        <span className="block text-xs text-ink-soft">
                          Jobseekers & applications
                        </span>
                      </span>
                    </li>
                  </ul>
                </Card>

                <Card>
                  <h2 className="text-xl font-bold text-abyss-900">Follow us</h2>
                  <div className="mt-4 flex gap-3">
                    <a
                      href={site.social.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Team Trident on LinkedIn"
                      className="rounded-full border border-foam-200 p-3 text-ink-soft hover:border-current-500 hover:text-current-700"
                    >
                      <LinkedInIcon className="h-5 w-5" />
                    </a>
                    <a
                      href={site.social.facebook}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Team Trident on Facebook"
                      className="rounded-full border border-foam-200 p-3 text-ink-soft hover:border-current-500 hover:text-current-700"
                    >
                      <FacebookIcon className="h-5 w-5" />
                    </a>
                  </div>
                </Card>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-3">
              <Card>
                <h2 className="text-2xl font-bold text-abyss-900">
                  Send us a message
                </h2>
                <p className="mt-2 text-sm text-ink-soft">
                  Choose the inquiry type that fits and we&apos;ll route your
                  message to the right team.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
