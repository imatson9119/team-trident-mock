"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useConsent } from "@/lib/useConsent";

export function CookieBanner() {
  const { consent, save } = useConsent();
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  // undefined = still reading storage; object = already decided
  if (consent !== null) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl border border-ink bg-foam-50 p-6 text-sm shadow-2xl"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brass-600">
        Cookies
      </p>
      <p className="mt-2 font-display text-xl font-semibold text-abyss-900">
        We value your privacy
      </p>
      <p className="mt-1 leading-relaxed text-ink-soft">
        We use essential cookies to make this site work, and optional
        analytics cookies to understand how it is used. You can change your
        choice anytime via &ldquo;Cookie preferences&rdquo; in the footer.
      </p>

      {showPrefs && (
        <div className="mt-4 space-y-3 border border-foam-200 bg-white p-4">
          <label className="flex items-center justify-between gap-4">
            <span className="text-ink">
              Strictly necessary
              <span className="block text-xs text-ink-soft">
                Required for the site to function. Always on.
              </span>
            </span>
            <input type="checkbox" checked disabled className="h-4 w-4 accent-brass-600" />
          </label>
          <label className="flex items-center justify-between gap-4">
            <span className="text-ink">
              Analytics
              <span className="block text-xs text-ink-soft">
                Helps us improve the site. Off by default.
              </span>
            </span>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="h-4 w-4 accent-brass-600"
            />
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button size="md" onClick={() => save(true)}>
          Accept all
        </Button>
        <Button
          size="md"
          variant="secondary"
          onClick={() => save(showPrefs ? analytics : false)}
        >
          {showPrefs ? "Save preferences" : "Necessary only"}
        </Button>
        {!showPrefs && (
          <button
            type="button"
            onClick={() => setShowPrefs(true)}
            className="text-current-700 underline underline-offset-4 hover:text-brass-600"
          >
            Manage preferences
          </button>
        )}
      </div>
    </div>
  );
}
