"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

// Submits to Web3Forms (https://web3forms.com) — no custom backend required.
// The access key is a public, domain-checked identifier (Web3Forms' own
// design), but it's still read from an env var rather than hardcoded so it
// can differ between environments and isn't duplicated in source.
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    const formData = new FormData(event.currentTarget);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      const result = await response.json();
      setStatus(result.success ? "success" : "error");
      if (result.success) event.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p role="status" className="rounded-md bg-brand-green-light/20 p-6 text-brand-charcoal">
        Thanks — your message has been sent. We&rsquo;ll be in touch shortly.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {!WEB3FORMS_ACCESS_KEY && (
        <p role="alert" className="rounded-md bg-brand-off-white p-4 text-sm text-brand-charcoal">
          The contact form isn&rsquo;t configured yet (missing Web3Forms access key). In the
          meantime, reach us directly by phone or email above.
        </p>
      )}

      <div>
        <label htmlFor="name" className="block text-sm font-bold text-brand-charcoal">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="mt-1 w-full rounded-md border border-brand-off-white px-4 py-2 text-brand-charcoal focus:border-brand-green focus:outline-none focus:ring-1 focus:ring-brand-green"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-bold text-brand-charcoal">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-md border border-brand-off-white px-4 py-2 text-brand-charcoal focus:border-brand-green focus:outline-none focus:ring-1 focus:ring-brand-green"
        />
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-bold text-brand-charcoal">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          className="mt-1 w-full rounded-md border border-brand-off-white px-4 py-2 text-brand-charcoal focus:border-brand-green focus:outline-none focus:ring-1 focus:ring-brand-green"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-bold text-brand-charcoal">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="mt-1 w-full rounded-md border border-brand-off-white px-4 py-2 text-brand-charcoal focus:border-brand-green focus:outline-none focus:ring-1 focus:ring-brand-green"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-md bg-brand-off-white p-4 text-sm font-bold text-brand-charcoal">
          Something went wrong sending your message. Please try again, or email us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-md bg-brand-charcoal px-8 py-3 font-display text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
