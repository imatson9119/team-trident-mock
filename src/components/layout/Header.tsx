"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { headerNav } from "@/data/nav";
import { MobileMenu } from "./MobileMenu";

/**
 * Top-level items with children are real links to their hub page; the
 * dropdown opens on hover/focus, and a separate chevron button toggles it
 * for keyboard and touch. Clicking the label always navigates.
 */
function NavGroup({
  group,
  open,
  onOpen,
  onClose,
}: {
  group: (typeof headerNav)[number];
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <span className="flex items-center">
        <Link
          href={group.href!}
          className="px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink hover:text-brass-600"
        >
          {group.label}
        </Link>
        <button
          type="button"
          aria-label={`${group.label} submenu`}
          aria-expanded={open}
          aria-haspopup="true"
          onClick={open ? onClose : onOpen}
          className="-ml-2 p-1 text-ink-soft hover:text-brass-600"
        >
          <ChevronDown
            aria-hidden="true"
            className={`h-3.5 w-3.5 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </span>
      {open && (
        <div className="absolute left-0 top-full z-40 w-72 pt-1">
          <div className="border border-ink bg-foam-50">
            {group.links!.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={`block px-4 py-3 hover:bg-foam-100 ${
                  i > 0 ? "border-t border-foam-200" : ""
                }`}
              >
                <span className="block font-display text-base font-semibold text-abyss-900">
                  {link.label}
                </span>
                {link.description && (
                  <span className="mt-0.5 block text-xs text-ink-soft">
                    {link.description}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  // Close menus on navigation
  useEffect(() => {
    setOpenGroup(null);
    setMobileOpen(false);
  }, [pathname]);

  // Close dropdown on Escape or outside interaction
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenGroup(null);
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenGroup(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/20 bg-foam-50/95 text-ink backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-brass-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" aria-label="Team Trident home" className="shrink-0 text-ink">
          <Logo />
        </Link>

        <nav ref={navRef} aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {headerNav.map((group) =>
            group.links ? (
              <NavGroup
                key={group.label}
                group={group}
                open={openGroup === group.label}
                onOpen={() => setOpenGroup(group.label)}
                onClose={() => setOpenGroup(null)}
              />
            ) : (
              <Link
                key={group.label}
                href={group.href!}
                className="px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink hover:text-brass-600"
              >
                {group.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href="/jobs" size="md">
            Find a job
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(true)}
          className="p-2 hover:text-brass-600 lg:hidden"
        >
          <Menu aria-hidden="true" className="h-6 w-6" />
        </button>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
