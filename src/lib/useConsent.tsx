"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export interface Consent {
  necessary: true;
  analytics: boolean;
  ts: number;
}

const STORAGE_KEY = "tt-consent";

interface ConsentContextValue {
  /** null = undecided (banner shows); undefined = not yet read from storage */
  consent: Consent | null | undefined;
  save: (analytics: boolean) => void;
  reopen: () => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<Consent | null | undefined>(undefined);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      setConsent(raw ? (JSON.parse(raw) as Consent) : null);
    } catch {
      setConsent(null);
    }
  }, []);

  const save = useCallback((analytics: boolean) => {
    const value: Consent = { necessary: true, analytics, ts: Date.now() };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
      // storage unavailable; consent lives for the session only
    }
    setConsent(value);
  }, []);

  const reopen = useCallback(() => setConsent(null), []);

  return (
    <ConsentContext.Provider value={{ consent, save, reopen }}>
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used within ConsentProvider");
  return ctx;
}
