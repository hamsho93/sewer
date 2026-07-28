import { contact, type IntentValue } from "@/content/site";

export const contactFieldOrder = [
  "name",
  "company",
  "buildings",
  "phone",
  "email",
] as const;

export type ContactField = (typeof contactFieldOrder)[number];

export type ContactValues = Record<ContactField, string>;

export type FieldErrors = Partial<Record<ContactField | "intent", string>>;

export const emptyContactValues: ContactValues = {
  name: "",
  company: "",
  buildings: "",
  phone: "",
  email: "",
};

export const contactFields: {
  name: ContactField;
  label: string;
  type: "text" | "tel" | "email";
  autoComplete: string;
  required: boolean;
  hint?: string;
}[] = [
  {
    name: "name",
    label: "Your name",
    type: "text",
    autoComplete: "name",
    required: true,
  },
  {
    name: "company",
    label: "Company or managing agent",
    type: "text",
    autoComplete: "organization",
    required: true,
  },
  {
    name: "buildings",
    label: "Building(s) or address",
    type: "text",
    autoComplete: "street-address",
    required: true,
    hint: "One address, or a note about how many buildings are involved.",
  },
  {
    name: "phone",
    label: "Phone",
    type: "tel",
    autoComplete: "tel",
    required: false,
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    autoComplete: "email",
    required: true,
  },
];

const intentValues = contact.intents.map((option) => option.value) as string[];

/** Deliberately permissive: rejecting unusual but valid addresses costs leads. */
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(
  field: ContactField,
  value: string,
): string | undefined {
  const trimmed = value.trim();
  const config = contactFields.find((item) => item.name === field);

  if (config?.required && trimmed.length === 0) {
    return `${config.label} is required.`;
  }

  if (field === "email" && trimmed.length > 0 && !emailPattern.test(trimmed)) {
    return "Enter a valid email address.";
  }

  if (field === "phone" && trimmed.length > 0) {
    const digits = trimmed.replace(/\D/g, "");
    if (digits.length < 10) return "Enter a phone number with at least 10 digits.";
  }

  if (trimmed.length > 500) {
    return "That is longer than we can accept.";
  }

  return undefined;
}

export function validateContact(
  intent: string | null,
  values: ContactValues,
): FieldErrors {
  const errors: FieldErrors = {};

  if (!intent || !intentValues.includes(intent)) {
    errors.intent = "Choose what you need so we can route your request.";
  }

  for (const field of contactFieldOrder) {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }

  return errors;
}

export function intentLabel(intent: string): string {
  return (
    contact.intents.find((option) => option.value === intent)?.label ?? intent
  );
}

export function isIntentValue(value: unknown): value is IntentValue {
  return typeof value === "string" && intentValues.includes(value);
}

/** Name of the honeypot input. Real users never see or fill this. */
export const honeypotField = "website_url";
