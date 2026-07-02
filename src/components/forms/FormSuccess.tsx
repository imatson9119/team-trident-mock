"use client";

import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function FormSuccess({
  title,
  message,
  onReset,
}: {
  title: string;
  message: string;
  onReset: () => void;
}) {
  return (
    <div
      role="status"
      className="flex flex-col items-center rounded-xl border border-current-500/30 bg-current-500/5 px-6 py-12 text-center"
    >
      <CheckCircle2 aria-hidden="true" className="h-12 w-12 text-current-500" />
      <h3 className="mt-4 text-xl font-bold text-abyss-900">{title}</h3>
      <p className="mt-2 max-w-md text-ink-soft">{message}</p>
      <Button variant="secondary" className="mt-6" onClick={onReset}>
        Submit another
      </Button>
    </div>
  );
}
