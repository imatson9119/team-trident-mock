"use client";

import { Button } from "@/components/ui/Button";
import { useMockSubmit } from "@/lib/useMockSubmit";
import { checked, email, phone, required } from "@/lib/validators";
import { ConsentCheckbox, SelectField, TextArea, TextField } from "./Field";
import { FormSuccess } from "./FormSuccess";

const rules = {
  name: [required("Full name")],
  email: [required("Email"), email],
  phone: [phone],
  topic: [required("Inquiry type")],
  consent: [checked("Please agree so we can respond to your message.")],
};

const topics = ["Employer Contact", "Job Candidate Contact", "General Questions"];

export function ContactForm() {
  const { values, errors, status, setValue, handleSubmit, reset } =
    useMockSubmit(rules);

  if (status === "success") {
    return (
      <FormSuccess
        title="Message sent"
        message="Thanks for getting in touch. The right member of our team will respond shortly."
        onReset={reset}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <TextField
        label="Full name"
        name="name"
        value={values.name ?? ""}
        error={errors.name}
        onChange={setValue}
        placeholder="Taylor Brooks"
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
          label="Phone number (optional)"
          name="phone"
          type="tel"
          value={values.phone ?? ""}
          error={errors.phone}
          onChange={setValue}
          placeholder="+1 (555) 000-0000"
        />
      </div>
      <SelectField
        label="How can we help today?"
        name="topic"
        value={values.topic ?? ""}
        error={errors.topic}
        onChange={setValue}
        options={topics}
        placeholder="Choose an inquiry type"
      />
      <TextArea
        label="Message (optional)"
        name="message"
        value={values.message ?? ""}
        error={errors.message}
        onChange={setValue}
        placeholder="Tell us a little about your needs…"
      />
      <ConsentCheckbox
        name="consent"
        value={values.consent ?? "false"}
        error={errors.consent}
        onChange={setValue}
        label="I agree to allow Team Trident to contact me and process my information."
      />
      <Button type="submit" disabled={status === "submitting"} className="w-full">
        {status === "submitting" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
