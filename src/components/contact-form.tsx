"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { contact, type IntentValue } from "@/content/site";
import { Icon } from "@/components/icons";
import { onIntentRequest } from "@/lib/intent";
import {
  contactFields,
  emptyContactValues,
  honeypotField,
  validateContact,
  validateField,
  type ContactField,
  type ContactValues,
  type FieldErrors,
} from "@/lib/contact-schema";

export function ContactForm() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [intent, setIntent] = useState<IntentValue | null>(null);
  const [values, setValues] = useState<ContactValues>(emptyContactValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const shouldFocus = useRef(false);

  const chooseIntent = useCallback((next: IntentValue) => {
    setIntent(next);
    setErrors((current) => ({ ...current, intent: undefined }));
    shouldFocus.current = true;
    setStep(2);
  }, []);

  // Lets the hero's "Schedule a Building Assessment" land on a filled-in step 1.
  useEffect(() => onIntentRequest(chooseIntent), [chooseIntent]);

  useEffect(() => {
    if (step === 2 && shouldFocus.current) {
      shouldFocus.current = false;
      firstFieldRef.current?.focus();
    }
  }, [step]);

  function updateField(field: ContactField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    // Clear an existing error as soon as the field is corrected, but do not
    // introduce new errors mid-keystroke.
    setErrors((current) =>
      current[field] ? { ...current, [field]: undefined } : current,
    );
  }

  function handleBlur(field: ContactField) {
    const error = validateField(field, values[field]);
    setErrors((current) => ({ ...current, [field]: error }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);

    const nextErrors = validateContact(intent, values);
    setErrors(nextErrors);

    if (nextErrors.intent) {
      setStep(1);
      return;
    }

    const firstInvalid = contactFields.find((field) => nextErrors[field.name]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid.name}`)?.focus();
      return;
    }

    const form = event.currentTarget;
    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intent,
          ...values,
          [honeypotField]:
            (form.elements.namedItem(honeypotField) as HTMLInputElement | null)
              ?.value ?? "",
        }),
      });

      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      router.push("/thank-you");
    } catch {
      setSubmitting(false);
      setSubmitError(
        "Something went wrong sending your request. Please call or email us and we will pick it up right away.",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="card-lifted h-fit rounded-lg p-6 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="spec-label text-ink-600">Step {step} of 2</p>
        {step === 2 && (
          <button
            type="button"
            onClick={() => setStep(1)}
            className="text-[0.8125rem] font-semibold text-oxide-600 underline-offset-4 hover:underline"
          >
            Back
          </button>
        )}
      </div>

      <div
        aria-hidden="true"
        className="mt-3 flex gap-1.5"
        data-testid="progress"
      >
        <span className="h-1 flex-1 rounded-full bg-oxide-600" />
        <span
          className={`h-1 flex-1 rounded-full ${
            step === 2 ? "bg-oxide-600" : "bg-ink-900/12"
          }`}
        />
      </div>

      {step === 1 ? (
        <fieldset className="mt-6">
          <legend className="font-display text-xl font-semibold tracking-tight text-ink-900">
            What do you need?
          </legend>
          {errors.intent && (
            <p className="mt-2 text-sm text-red-700">{errors.intent}</p>
          )}
          <div className="mt-4 flex flex-col gap-3">
            {contact.intents.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => chooseIntent(option.value)}
                className="group flex min-h-14 items-center gap-4 rounded-lg border border-ink-900/15 bg-white px-4 py-3 text-left transition-colors duration-150 hover:border-oxide-600/60 hover:bg-oxide-50 active:translate-y-px"
              >
                <span className="flex-1">
                  <span className="block text-[0.9375rem] font-semibold text-ink-900">
                    {option.label}
                  </span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ink-600">
                    {option.body}
                  </span>
                </span>
                <Icon
                  name="arrowRight"
                  className="h-5 w-5 shrink-0 text-ink-500 transition-colors group-hover:text-oxide-600"
                />
              </button>
            ))}
          </div>
        </fieldset>
      ) : (
        <div className="mt-6">
          <p className="font-display text-xl font-semibold tracking-tight text-ink-900">
            Where should we send it?
          </p>

          <div className="mt-5 flex flex-col gap-4">
            {contactFields.map((field, index) => {
              const error = errors[field.name];
              const describedBy =
                [
                  error ? `contact-${field.name}-error` : null,
                  field.hint ? `contact-${field.name}-hint` : null,
                ]
                  .filter(Boolean)
                  .join(" ") || undefined;

              return (
                <div key={field.name}>
                  <label
                    htmlFor={`contact-${field.name}`}
                    className="block text-[0.8125rem] font-semibold text-ink-800"
                  >
                    {field.label}
                    {!field.required && (
                      <span className="ml-1.5 font-normal text-ink-500">
                        optional
                      </span>
                    )}
                  </label>
                  {field.hint && (
                    <p
                      id={`contact-${field.name}-hint`}
                      className="mt-1 text-[0.75rem] text-ink-500"
                    >
                      {field.hint}
                    </p>
                  )}
                  <input
                    ref={index === 0 ? firstFieldRef : undefined}
                    id={`contact-${field.name}`}
                    name={field.name}
                    type={field.type}
                    inputMode={field.type === "tel" ? "tel" : undefined}
                    autoComplete={field.autoComplete}
                    required={field.required}
                    value={values[field.name]}
                    onChange={(event) =>
                      updateField(field.name, event.target.value)
                    }
                    onBlur={() => handleBlur(field.name)}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={describedBy}
                    className={`mt-1.5 block min-h-11 w-full rounded-lg border bg-white px-3.5 text-base text-ink-900 outline-none transition-colors placeholder:text-ink-500 focus:border-oxide-600 focus:ring-2 focus:ring-oxide-600/25 ${
                      error ? "border-red-600" : "border-ink-900/20"
                    }`}
                  />
                  {error && (
                    <p
                      id={`contact-${field.name}-error`}
                      className="mt-1.5 text-[0.8125rem] text-red-700"
                    >
                      {error}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Honeypot: hidden from users and assistive tech, catches bots. */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor={honeypotField}>Website</label>
            <input
              id={honeypotField}
              name={honeypotField}
              type="text"
              tabIndex={-1}
              aria-hidden="true"
              autoComplete="off"
              defaultValue=""
            />
          </div>

          {submitError && (
            <p
              role="alert"
              className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-[0.875rem] text-red-800"
            >
              {submitError}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-oxide-600 px-5 text-base font-semibold text-white transition-colors duration-150 hover:bg-oxide-700 active:translate-y-px disabled:opacity-70"
          >
            {submitting ? "Sending…" : contact.submitLabel}
          </button>

          <p aria-live="polite" className="mt-3 text-center text-[0.8125rem] text-ink-600">
            {submitting ? "Sending your request…" : contact.reassurance}
          </p>
        </div>
      )}
    </form>
  );
}
