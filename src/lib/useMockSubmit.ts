"use client";

import { useCallback, useState } from "react";
import { validate, type Validator } from "./validators";

export type SubmitStatus = "idle" | "submitting" | "success";

/**
 * Client-side mock form handler: validates, fakes a short network delay,
 * then flips to a success state. No data leaves the browser.
 */
export function useMockSubmit(rules: Record<string, Validator[]>) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const setValue = useCallback((name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const nextErrors = validate(values, rules);
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length > 0) return;
      setStatus("submitting");
      window.setTimeout(() => setStatus("success"), 700);
    },
    [values, rules],
  );

  const reset = useCallback(() => {
    setValues({});
    setErrors({});
    setStatus("idle");
  }, []);

  return { values, errors, status, setValue, handleSubmit, reset };
}
