"use client";

import { Button } from "@/components/ui/Button";
import { useMockSubmit } from "@/lib/useMockSubmit";
import { checked, email, phone, required } from "@/lib/validators";
import { ConsentCheckbox, FileField, TextField } from "./Field";
import { FormSuccess } from "./FormSuccess";

const rules = {
  name: [required("Full name")],
  email: [required("Email"), email],
  phone: [required("Phone number"), phone],
  resume: [required("Resume")],
  consent: [checked("Please agree so we can process your application.")],
};

export function ApplyForm({ position }: { position?: string }) {
  const { values, errors, status, setValue, handleSubmit, reset } =
    useMockSubmit(rules);

  if (status === "success") {
    return (
      <FormSuccess
        title="Application submitted"
        message="Thanks for applying! Our recruiting team screens every application, and we keep resumes on file for a full year against future openings."
        onReset={reset}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {position && (
        <div className="rounded-lg bg-current-500/10 px-4 py-3 text-sm font-medium text-current-700">
          Applying for: {position}
        </div>
      )}
      <TextField
        label="Full name"
        name="name"
        value={values.name ?? ""}
        error={errors.name}
        onChange={setValue}
        placeholder="Sam Rivera"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Email"
          name="email"
          type="email"
          value={values.email ?? ""}
          error={errors.email}
          onChange={setValue}
          placeholder="you@example.com"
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
      </div>
      <FileField
        label="Resume"
        name="resume"
        value={values.resume ?? ""}
        error={errors.resume}
        onChange={setValue}
        accept=".pdf,.doc,.docx"
        hint="PDF or Word document. Resumes are kept on file for one year."
      />
      <ConsentCheckbox
        name="consent"
        value={values.consent ?? "false"}
        error={errors.consent}
        onChange={setValue}
        label="I agree to allow Team Trident to contact me and process my information for recruitment purposes."
      />
      <Button type="submit" disabled={status === "submitting"} className="w-full">
        {status === "submitting" ? "Submitting…" : "Submit application"}
      </Button>
    </form>
  );
}
