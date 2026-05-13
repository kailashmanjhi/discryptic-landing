"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/Button";

type FormValues = {
  name: string;
  email: string;
  message: string;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  message: ""
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Partial<FormValues>>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(nextValues: FormValues) {
    const nextErrors: Partial<FormValues> = {};

    if (!nextValues.name.trim()) nextErrors.name = "Name is required.";
    if (!nextValues.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!isValidEmail(nextValues.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!nextValues.message.trim()) nextErrors.message = "Message is required.";

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setValues(initialValues);
    }
  }

  function updateField(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setSubmitted(false);
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  return (
    <form
      className="rounded-lg border border-slate-800/90 bg-surface/72 p-5 shadow-[0_18px_58px_rgba(0,0,0,0.22)] sm:p-7"
      onSubmit={handleSubmit}
      noValidate
      aria-describedby="contact-form-note"
    >
      <div className="mb-6 flex flex-col gap-3 border-b border-slate-800/90 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-slate-50">Start a conversation</h3>
          <p id="contact-form-note" className="mt-2 text-sm leading-6 text-muted">
            Share a short note and the best email for follow-up.
          </p>
        </div>
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
          All fields required
        </p>
      </div>
      {submitted ? (
        <div
          className="mb-6 rounded-md border border-emerald-400/25 bg-emerald-500/[0.08] px-4 py-3 text-sm font-medium text-emerald-200"
          role="status"
          aria-live="polite"
        >
          Message received. Discryptic will follow up soon.
        </div>
      ) : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-slate-200">
            Name <span className="text-blue-300" aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Jane Smith"
            className="mt-2 h-12 w-full rounded-md border border-slate-700 bg-background/70 px-4 text-sm text-slate-50 outline-none transition placeholder:text-slate-500 hover:border-slate-600 focus:border-blue-300 focus:ring-[3px] focus:ring-blue-500/25"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            autoComplete="name"
            required
          />
          {errors.name ? (
            <p id="name-error" className="mt-2 text-sm text-red-300">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium text-slate-200">
            Email <span className="text-blue-300" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="text"
            inputMode="email"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="jane@company.com"
            className="mt-2 h-12 w-full rounded-md border border-slate-700 bg-background/70 px-4 text-sm text-slate-50 outline-none transition placeholder:text-slate-500 hover:border-slate-600 focus:border-blue-300 focus:ring-[3px] focus:ring-blue-500/25"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            autoComplete="email"
            required
          />
          {errors.email ? (
            <p id="email-error" className="mt-2 text-sm text-red-300">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="text-sm font-medium text-slate-200">
          Message <span className="text-blue-300" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
          placeholder="Tell us what you are exploring."
          className="mt-2 w-full resize-none rounded-md border border-slate-700 bg-background/70 px-4 py-3 text-sm leading-7 text-slate-50 outline-none transition placeholder:text-slate-500 hover:border-slate-600 focus:border-blue-300 focus:ring-[3px] focus:ring-blue-500/25"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          required
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-sm text-red-300">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" className="h-12 w-full px-6 shadow-[0_14px_36px_rgba(59,130,246,0.22)] sm:w-auto">
          Send Message
        </Button>
      </div>
    </form>
  );
}
