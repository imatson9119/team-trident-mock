"use client";

import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { FacebookIcon, LinkedInIcon } from "@/components/brand/SocialIcons";
import { footerColumns } from "@/data/nav";
import { site } from "@/data/site";
import { useConsent } from "@/lib/useConsent";

export function Footer() {
  const { reopen } = useConsent();
  return (
    <footer className="border-t-4 border-brass-600 bg-abyss-950 text-mist-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" aria-label="Team Trident home" className="inline-block text-foam-50">
              <Logo />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {site.tagline} Veteran-owned and Texas-based, staffing the
              offshore, energy, renewables, and aerospace industries since{" "}
              {site.founded}.
            </p>
            <dl className="mt-8 max-w-sm space-y-0 border-t border-abyss-800 font-mono text-xs">
              {[
                {
                  k: "Office",
                  v: `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`,
                },
                { k: "Phone", v: site.phone, href: site.phoneHref },
                { k: "Fax", v: site.fax },
                {
                  k: "Sales",
                  v: site.emails.sales,
                  href: `mailto:${site.emails.sales}`,
                },
                {
                  k: "Jobs",
                  v: site.emails.jobs,
                  href: `mailto:${site.emails.jobs}`,
                },
              ].map(({ k, v, href }) => (
                <div
                  key={k}
                  className="flex gap-4 border-b border-abyss-800 py-2.5"
                >
                  <dt className="w-14 shrink-0 uppercase tracking-[0.12em] text-mist-400">
                    {k}
                  </dt>
                  <dd>
                    {href ? (
                      <a href={href} className="hover:text-brass-400">
                        {v}
                      </a>
                    ) : (
                      v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex gap-4">
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Team Trident on LinkedIn"
                className="text-mist-400 hover:text-brass-400"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Team Trident on Facebook"
                className="text-mist-400 hover:text-brass-400"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {footerColumns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-brass-400">
                {col.heading}
              </h2>
              <ul className="mt-5 space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-brass-400">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-abyss-800 pt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mist-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Team Trident · All rights reserved</p>
          <button
            type="button"
            onClick={reopen}
            className="underline-offset-4 hover:text-brass-400 hover:underline"
          >
            Cookie preferences
          </button>
        </div>
      </div>
    </footer>
  );
}
