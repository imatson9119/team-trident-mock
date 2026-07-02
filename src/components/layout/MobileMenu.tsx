"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { headerNav } from "@/data/nav";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <div
        className="absolute inset-0 bg-abyss-950/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-abyss-900 p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <Logo />
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="rounded-lg p-2 text-foam-100 hover:bg-abyss-800"
          >
            <X aria-hidden="true" className="h-6 w-6" />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-8 flex-1 space-y-1">
          {headerNav.map((group) =>
            group.links ? (
              <div key={group.label}>
                <button
                  type="button"
                  aria-expanded={expanded === group.label}
                  onClick={() =>
                    setExpanded(expanded === group.label ? null : group.label)
                  }
                  className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left font-display font-semibold text-white hover:bg-abyss-800"
                >
                  {group.label}
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 text-current-400 transition-transform ${
                      expanded === group.label ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expanded === group.label && (
                  <div className="ml-3 space-y-1 border-l border-abyss-700 pl-3">
                    {group.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={onClose}
                        className="block rounded-lg px-3 py-2.5 text-sm text-foam-100 hover:bg-abyss-800"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={group.label}
                href={group.href!}
                onClick={onClose}
                className="block rounded-lg px-3 py-3 font-display font-semibold text-white hover:bg-abyss-800"
              >
                {group.label}
              </Link>
            ),
          )}
        </nav>

        <div className="mt-8 grid gap-3">
          <ButtonLink href="/jobs" onClick={onClose}>
            Find a Job
          </ButtonLink>
          <ButtonLink href="/contact" variant="onDark" onClick={onClose}>
            Hire Talent
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
