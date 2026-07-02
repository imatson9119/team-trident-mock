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
      className="flex flex-col items-center border-2 border-ink bg-white px-6 py-12 text-center"
    >
      <CheckCircle2 aria-hidden="true" className="h-10 w-10 text-brass-600" />
      <h3 className="mt-4 font-display text-2xl font-bold uppercase text-abyss-900">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-ink-soft">{message}</p>
      <Button variant="secondary" className="mt-6" onClick={onReset}>
        Submit another
      </Button>
    </div>
  );
}
