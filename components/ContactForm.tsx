"use client";

import { useState } from "react";
import { ui } from "@/content/ui";

type ContactFormProps = {
  submitLabel: string;
  interestOptions: readonly string[];
  privacyHref: string;
};

export function ContactForm({ submitLabel, interestOptions, privacyHref }: ContactFormProps) {
  const [interest, setInterest] = useState<string>(interestOptions[0] ?? "");

  return (
    <form className="card space-y-6" action="#" method="post">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-navy">{ui.form.name}</label>
        <input id="name" name="name" required className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3" />
      </div>
      <div>
        <label htmlFor="company" className="block text-sm font-medium text-navy">{ui.form.company}</label>
        <input id="company" name="company" className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-navy">{ui.form.email}</label>
          <input id="email" name="email" type="email" required className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3" />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-navy">{ui.form.phone}</label>
          <input id="phone" name="phone" type="tel" className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3" />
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
          className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3"
        >
          {interestOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-navy">{ui.form.message}</label>
        <textarea id="message" name="message" required rows={6} className="mt-2 w-full rounded-md border border-line bg-white px-4 py-3" />
      </div>
      <div className="flex items-start gap-3">
        <input id="privacy" name="privacy" type="checkbox" required className="mt-1 h-5 w-5 accent-gold" />
        <label htmlFor="privacy" className="text-sm text-muted">
          {ui.form.privacyBefore}
          <a href={privacyHref} className="text-navy underline decoration-gold">{ui.form.privacyLink}</a>
          {ui.form.privacyAfter}
        </label>
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto">{submitLabel}</button>
    </form>
  );
}
