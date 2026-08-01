"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrors({});

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const payload = {
      ...data,
      consent: data.consent === "on",
      companyWebsite: data.companyWebsite || "", // honeypot
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok) {
        if (json.fieldErrors) setErrors(json.fieldErrors);
        setStatus("error");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded border border-olive/30 bg-white p-8 text-center">
        <h3 className="font-display text-xl font-semibold text-ink">Message sent</h3>
        <p className="mt-2 text-ink-soft">
          Thanks for reaching out — we typically respond within one to two business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot — hidden from real users, visible to naive bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Leave this field empty</label>
        <input type="text" id="companyWebsite" name="companyWebsite" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-ink">Full name</label>
        <input id="name" name="name" required className="mt-1.5 w-full rounded border border-ink/20 px-3 py-2.5 text-sm" />
        {errors.name && <p className="mt-1 text-xs text-terracotta">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-ink">Email</label>
        <input id="email" name="email" type="email" required className="mt-1.5 w-full rounded border border-ink/20 px-3 py-2.5 text-sm" />
        {errors.email && <p className="mt-1 text-xs text-terracotta">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="company" className="block text-sm font-medium text-ink">Company / organization (optional)</label>
        <input id="company" name="company" className="mt-1.5 w-full rounded border border-ink/20 px-3 py-2.5 text-sm" />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-ink">Message</label>
        <textarea id="message" name="message" rows={5} required className="mt-1.5 w-full rounded border border-ink/20 px-3 py-2.5 text-sm" />
        {errors.message && <p className="mt-1 text-xs text-terracotta">{errors.message}</p>}
      </div>

      <div className="flex items-start gap-2">
        <input id="consent" name="consent" type="checkbox" required className="mt-1" />
        <label htmlFor="consent" className="text-sm text-ink-soft">
          I agree to be contacted about this inquiry and have read the{" "}
          <a href="/privacy" className="text-terracotta underline">Privacy Policy</a>.
        </label>
      </div>
      {errors.consent && <p className="text-xs text-terracotta">{errors.consent}</p>}

      {status === "error" && !Object.keys(errors).length && (
        <p role="alert" className="text-sm text-terracotta">
          Something went wrong sending your message. Please try again, or email us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded bg-terracotta px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
