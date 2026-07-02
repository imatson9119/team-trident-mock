"use client";

import { useId, type ReactNode } from "react";

interface FieldShellProps {
  label: string;
  error?: string;
  children: (props: {
    id: string;
    describedBy?: string;
    invalid: boolean;
  }) => ReactNode;
}

const inputClass =
  "w-full border border-foam-200 bg-white px-4 py-3 text-sm text-ink placeholder:text-mist-400 focus:border-ink";
const inputErrorClass = "border-red-400";

function FieldShell({ label, error, children }: FieldShellProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-abyss-900"
      >
        {label}
      </label>
      {children({
        id,
        describedBy: error ? errorId : undefined,
        invalid: Boolean(error),
      })}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

interface CommonProps {
  label: string;
  name: string;
  value: string;
  error?: string;
  onChange: (name: string, value: string) => void;
}

export function TextField({
  label,
  name,
  value,
  error,
  onChange,
  type = "text",
  placeholder,
}: CommonProps & { type?: string; placeholder?: string }) {
  return (
    <FieldShell label={label} error={error}>
      {({ id, describedBy, invalid }) => (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(name, e.target.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={`${inputClass} ${invalid ? inputErrorClass : ""}`}
        />
      )}
    </FieldShell>
  );
}

export function TextArea({
  label,
  name,
  value,
  error,
  onChange,
  placeholder,
}: CommonProps & { placeholder?: string }) {
  return (
    <FieldShell label={label} error={error}>
      {({ id, describedBy, invalid }) => (
        <textarea
          id={id}
          name={name}
          rows={4}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(name, e.target.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={`${inputClass} resize-y ${invalid ? inputErrorClass : ""}`}
        />
      )}
    </FieldShell>
  );
}

export function SelectField({
  label,
  name,
  value,
  error,
  onChange,
  options,
  placeholder,
}: CommonProps & { options: string[]; placeholder?: string }) {
  return (
    <FieldShell label={label} error={error}>
      {({ id, describedBy, invalid }) => (
        <select
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={`${inputClass} ${invalid ? inputErrorClass : ""} ${value ? "" : "text-mist-400"}`}
        >
          <option value="" disabled>
            {placeholder ?? "Select an option"}
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="text-ink">
              {option}
            </option>
          ))}
        </select>
      )}
    </FieldShell>
  );
}

export function FileField({
  label,
  name,
  value,
  error,
  onChange,
  accept,
  hint,
}: CommonProps & { accept?: string; hint?: string }) {
  return (
    <FieldShell label={label} error={error}>
      {({ id, describedBy, invalid }) => (
        <>
          <input
            id={id}
            name={name}
            type="file"
            accept={accept}
            onChange={(e) => onChange(name, e.target.files?.[0]?.name ?? "")}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            className={`${inputClass} file:mr-4 file:border file:border-ink file:bg-transparent file:px-4 file:py-1.5 file:font-display file:text-sm file:font-semibold file:uppercase file:tracking-[0.08em] file:text-ink ${invalid ? inputErrorClass : ""}`}
          />
          {value && (
            <p className="mt-1.5 text-sm text-ink-soft">Selected: {value}</p>
          )}
          {hint && !value && (
            <p className="mt-1.5 text-xs text-mist-400">{hint}</p>
          )}
        </>
      )}
    </FieldShell>
  );
}

export function ConsentCheckbox({
  name,
  value,
  error,
  onChange,
  label,
}: Omit<CommonProps, "label"> & { label: string }) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="flex items-start gap-3 text-sm text-ink-soft">
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={value === "true"}
          onChange={(e) => onChange(name, e.target.checked ? "true" : "false")}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="mt-0.5 h-4 w-4 shrink-0 accent-brass-600"
        />
        <span>{label}</span>
      </label>
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
