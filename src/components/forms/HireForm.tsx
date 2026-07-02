"use client";

import { Button } from "@/components/ui/Button";
import { useMockSubmit } from "@/lib/useMockSubmit";
import { checked, email, phone, required } from "@/lib/validators";
import { ConsentCheckbox, TextField } from "./Field";
import { FormSuccess } from "./FormSuccess";

const rules = {
  name: [required("Full name")],
  email: [required("Business email"), email],
  phone: [required("Phone number"), phone],
  consent: [checked("Please agree so we can contact you.")],
};

export function HireForm({
  heading = "Hire Someone",
  cta = "Request a callback",
}: {
  heading?: string;
  cta?: string;
}) {
  const { values, errors, status, setValue, handleSubmit, reset } =
    useMockSubmit(rules);

  if (status === "success") {
    return (
      <FormSuccess
        title="Request received"
        message="A member of our recruiting team will reach out within one business day to talk through your staffing needs."
        onReset={reset}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <h3 className="text-2xl font-bold text-abyss-900">{heading}</h3>
      <p className="text-sm text-ink-soft">
        Tell us how to reach you and we&apos;ll take it from there.
      </p>
      <TextField
        label="Full name"
        name="name"
        value={values.name ?? ""}
        error={errors.name}
        onChange={setValue}
        placeholder="Jordan Alvarez"
      />
      <TextField
        label="Business email"
        name="email"
        type="email"
        value={values.email ?? ""}
        error={errors.email}
        onChange={setValue}
        placeholder="you@company.com"
      />
      <TextField
        label="Phone number"
        name="phone"
        type="tel"
        value={values.phone ?? ""}
        error={errors.phone}
        onChange={setValue}
        placeholder="+1 (555) 000-0000"
      />
      <ConsentCheckbox
        name="consent"
        value={values.consent ?? "false"}
        error={errors.consent}
        onChange={setValue}
        label="I agree to allow Team Trident to contact me and process my information for this request."
      />
      <Button type="submit" disabled={status === "submitting"} className="w-full">
        {status === "submitting" ? "Sending…" : cta}
      </Button>
    </form>
  );
}
