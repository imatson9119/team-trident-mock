export type Validator = (value: string) => string | null;

export const required =
  (label: string): Validator =>
  (value) =>
    value.trim() ? null : `${label} is required.`;

export const email: Validator = (value) => {
  if (!value.trim()) return null; // pair with required()
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
    ? null
    : "Enter a valid email address.";
};

export const phone: Validator = (value) => {
  if (!value.trim()) return null;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15
    ? null
    : "Enter a valid phone number.";
};

export const checked =
  (message: string): Validator =>
  (value) =>
    value === "true" ? null : message;

export function validate(
  values: Record<string, string>,
  rules: Record<string, Validator[]>,
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const [field, validators] of Object.entries(rules)) {
    for (const rule of validators) {
      const error = rule(values[field] ?? "");
      if (error) {
        errors[field] = error;
        break;
      }
    }
  }
  return errors;
}
