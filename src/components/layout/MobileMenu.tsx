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
        className="absolute inset-0 bg-abyss-950/60"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto border-l border-ink bg-foam-50 p-6">
        <div className="flex items-center justify-between">
          <Logo className="text-ink" />
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="p-2 text-ink hover:text-brass-600"
          >
            <X aria-hidden="true" className="h-6 w-6" />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-8 flex-1">
          {headerNav.map((group) =>
            group.links ? (
              <div key={group.label} className="border-b border-foam-200">
                <div className="flex items-center justify-between">
                  <Link
                    href={group.href!}
                    onClick={onClose}
                    className="flex-1 py-4 font-display text-2xl font-semibold uppercase text-abyss-900"
                  >
                    {group.label}
                  </Link>
                  <button
                    type="button"
                    aria-label={`${group.label} submenu`}
                    aria-expanded={expanded === group.label}
                    onClick={() =>
                      setExpanded(expanded === group.label ? null : group.label)
                    }
                    className="p-3 text-brass-600"
                  >
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 transition-transform ${
                        expanded === group.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
                {expanded === group.label && (
                  <div className="border-l-2 border-brass-500 pb-3 pl-4">
                    {group.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={onClose}
                        className="block py-2 text-sm text-ink-soft hover:text-brass-600"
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
                className="block border-b border-foam-200 py-4 font-display text-2xl font-semibold uppercase text-abyss-900"
              >
                {group.label}
              </Link>
            ),
          )}
        </nav>

        <div className="mt-8 grid gap-3">
          <ButtonLink href="/jobs" onClick={onClose}>
            Find a job
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary" onClick={onClose}>
            Hire talent
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
