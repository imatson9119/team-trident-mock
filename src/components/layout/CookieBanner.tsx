"use client";

import { useState } from "react";
import { Cookie } from "lucide-react";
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
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-xl border border-abyss-700 bg-abyss-900/95 p-6 text-sm shadow-2xl backdrop-blur"
    >
      <div className="flex items-start gap-3">
        <Cookie aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brass-500" />
        <div>
          <p className="font-display font-semibold text-white">
            We value your privacy
          </p>
          <p className="mt-1 leading-relaxed text-mist-300">
            We use essential cookies to make this site work, and optional
            analytics cookies to understand how it is used. You can change
            your choice anytime via &ldquo;Cookie preferences&rdquo; in the
            footer.
          </p>
        </div>
      </div>

      {showPrefs && (
        <div className="mt-4 space-y-3 rounded-lg border border-abyss-700 bg-abyss-800 p-4">
          <label className="flex items-center justify-between gap-4">
            <span className="text-foam-100">
              Strictly necessary
              <span className="block text-xs text-mist-400">
                Required for the site to function. Always on.
              </span>
            </span>
            <input type="checkbox" checked disabled className="h-4 w-4 accent-current-500" />
          </label>
          <label className="flex items-center justify-between gap-4">
            <span className="text-foam-100">
              Analytics
              <span className="block text-xs text-mist-400">
                Helps us improve the site. Off by default.
              </span>
            </span>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="h-4 w-4 accent-current-500"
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
          variant="onDark"
          onClick={() => save(showPrefs ? analytics : false)}
        >
          {showPrefs ? "Save preferences" : "Necessary only"}
        </Button>
        {!showPrefs && (
          <button
            type="button"
            onClick={() => setShowPrefs(true)}
            className="text-current-300 underline-offset-4 hover:underline"
          >
            Manage preferences
          </button>
        )}
      </div>
    </div>
  );
}
