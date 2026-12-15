"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { submitContactForm } from "@/app/[lang]/kontakt/actions";
import { contactLimits, initialContactFormState } from "@/lib/contact";
import { ui as uiText } from "@/content/ui";
import { contactInterestOptions } from "@/content/site";
import { localizeHref, type Locale } from "@/lib/i18n";

type ContactFormProps = {
  lang: Locale;
  submitLabel: string;
};

export function ContactForm({ lang, submitLabel }: ContactFormProps) {
  const ui = uiText[lang];
  const interestOptions = contactInterestOptions[lang];
  const privacyHref = localizeHref(lang, "/datenschutz");
  const [state, formAction, pending] = useActionState(submitContactForm, initialContactFormState);
  const [interest, setInterest] = useState<string>(state.values?.interest ?? interestOptions[0] ?? "");
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="card space-y-6" noValidate>
      <input type="hidden" name="lang" value={lang} />
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-navy">{ui.form.name}</label>
        <input
          id="name"
          name="name"
          maxLength={contactLimits.name}
          required
          defaultValue={state.values?.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3"
        />
        {errors.name ? <p id="name-error" role="alert" className="mt-1 text-sm text-red-700">{errors.name}</p> : null}
      </div>
      <div>
        <label htmlFor="company" className="block text-sm font-medium text-navy">{ui.form.company}</label>
        <input
          id="company"
          name="company"
          maxLength={contactLimits.company}
          defaultValue={state.values?.company}
          className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3"
        />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-navy">{ui.form.email}</label>
          <input
            id="email"
            name="email"
            maxLength={contactLimits.email}
            type="email"
            required
            defaultValue={state.values?.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3"
          />
          {errors.email ? <p id="email-error" role="alert" className="mt-1 text-sm text-red-700">{errors.email}</p> : null}
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-navy">{ui.form.phone}</label>
          <input
            id="phone"
            name="phone"
            maxLength={contactLimits.phone}
            type="tel"
            defaultValue={state.values?.phone}
            className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3"
          />
        </div>
      </div>
      <div>
        <label htmlFor="interest" className="block text-sm font-medium text-navy">{ui.form.interest}</label>
        <select
          id="interest"
          name="interest"
          required
          value={interest}
          onChange={(event) => setInterest(event.target.value)}
          aria-invalid={Boolean(errors.interest)}
          aria-describedby={errors.interest ? "interest-error" : undefined}
          className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3"
        >
          {interestOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
        {errors.interest ? <p id="interest-error" role="alert" className="mt-1 text-sm text-red-700">{errors.interest}</p> : null}
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-navy">{ui.form.message}</label>
        <textarea
          id="message"
          name="message"
          maxLength={contactLimits.message}
          required
          rows={6}
          defaultValue={state.values?.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3"
        />
        {errors.message ? <p id="message-error" role="alert" className="mt-1 text-sm text-red-700">{errors.message}</p> : null}
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex items-start gap-3">
        <input
          id="privacy"
          name="privacy"
          type="checkbox"
          value="on"
          required
          defaultChecked={state.values ? true : false}
          aria-invalid={Boolean(errors.privacy)}
          aria-describedby={errors.privacy ? "privacy-error" : undefined}
          className="mt-1 h-5 w-5 accent-gold"
        />
        <label htmlFor="privacy" className="text-sm text-muted">
          {ui.form.privacyBefore}
          <Link href={privacyHref} className="text-navy underline decoration-gold">{ui.form.privacyLink}</Link>
          {ui.form.privacyAfter}
        </label>
      </div>
      {errors.privacy ? <p id="privacy-error" role="alert" className="text-sm text-red-700">{errors.privacy}</p> : null}

      {state.message ? (
        <p role="status" aria-live="polite" className={state.status === "success" ? "font-medium text-navy" : "font-medium text-red-700"}>
          {state.message}
        </p>
      ) : null}
      {pending ? <p role="status" aria-live="polite" className="text-muted">{ui.form.sending}</p> : null}

      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={pending}>
        {pending ? ui.form.sending : submitLabel}
      </button>
    </form>
  );
}
