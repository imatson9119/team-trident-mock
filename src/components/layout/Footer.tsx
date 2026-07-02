"use client";

import Link from "next/link";
import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { FacebookIcon, LinkedInIcon } from "@/components/brand/SocialIcons";
import { footerColumns } from "@/data/nav";
import { site } from "@/data/site";
import { useConsent } from "@/lib/useConsent";

export function Footer() {
  const { reopen } = useConsent();
  return (
    <footer className="bg-abyss-950 text-mist-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" aria-label="Team Trident home" className="inline-block text-white">
              <Logo />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {site.tagline} Veteran-owned and Texas-based, staffing the
              offshore, energy, renewables, and aerospace industries since{" "}
              {site.founded}.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-current-400" />
                <span>
                  {site.address.street}, {site.address.city},{" "}
                  {site.address.state} {site.address.zip}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-current-400" />
                <a href={site.phoneHref} className="hover:text-current-300">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Printer aria-hidden="true" className="h-4 w-4 shrink-0 text-current-400" />
                <span>Fax {site.fax}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-current-400" />
                <a
                  href={`mailto:${site.emails.sales}`}
                  className="hover:text-current-300"
                >
                  {site.emails.sales}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-current-400" />
                <a
                  href={`mailto:${site.emails.jobs}`}
                  className="hover:text-current-300"
                >
                  {site.emails.jobs}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Team Trident on LinkedIn"
                className="rounded-full border border-abyss-700 p-2.5 hover:border-current-400 hover:text-current-300"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Team Trident on Facebook"
                className="rounded-full border border-abyss-700 p-2.5 hover:border-current-400 hover:text-current-300"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {footerColumns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="eyebrow text-current-400">{col.heading}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-current-300">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-abyss-800 pt-6 text-xs text-mist-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Team Trident. All rights reserved.
          </p>
          <button
            type="button"
            onClick={reopen}
            className="underline-offset-4 hover:text-current-300 hover:underline"
          >
            Cookie preferences
          </button>
        </div>
      </div>
    </footer>
  );
}
