"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const email = "ozzie@bespoke-mktg.com";

// Values match the Source options in the Notion leads database.
const heardOptions = [
  { value: "Referral", label: "Someone told me about you" },
  { value: "Instagram", label: "Instagram" },
  { value: "Event", label: "An event" },
  { value: "Walk-in", label: "We met in person" },
  { value: "Other", label: "Somewhere else" },
];

export function LeadForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const sentRef = useRef<HTMLDivElement>(null);

  // The form disappears on success, so move focus to the message that replaces it.
  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      // Netlify only accepts submissions posted to the static file that registers the form.
      const response = await fetch(`${base}/__forms.html`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="lead-sent" ref={sentRef} tabIndex={-1} role="status">
        <strong>Got it.</strong>
        <p>Your message came straight to me. I&apos;ll be in touch.</p>
      </div>
    );
  }

  return (
    <form className="lead-form" name="lead" method="POST" onSubmit={handleSubmit}>
      <input type="hidden" name="form-name" value="lead" />
      <input type="hidden" name="subject" value="New website lead (%{submissionId})" />
      <p hidden>
        <label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </p>
      <label>
        <span>Name</span>
        <input type="text" name="name" autoComplete="name" maxLength={120} required />
      </label>
      <label>
        <span>Business <small>optional</small></span>
        <input type="text" name="business" autoComplete="organization" maxLength={160} />
      </label>
      <label>
        <span>Email</span>
        <input type="email" name="email" autoComplete="email" maxLength={200} required />
      </label>
      <label>
        <span>Phone <small>optional</small></span>
        <input type="tel" name="phone" autoComplete="tel" maxLength={40} />
      </label>
      <label className="lead-wide">
        <span>What isn&apos;t working?</span>
        <textarea name="message" rows={3} maxLength={1900} required />
      </label>
      <label className="lead-wide">
        <span>How did you hear about me? <small>optional</small></span>
        <select name="heard" defaultValue="">
          <option value="">Pick one</option>
          {heardOptions.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>
      <button className="lead-wide" type="submit" aria-disabled={status === "sending"}>
        {status === "sending" ? "Sending" : "Send it"}
        <span className="ui-arrow ui-arrow-horizontal" aria-hidden="true" />
      </button>
      <p className="lead-note lead-wide" role={status === "error" ? "alert" : undefined}>
        {status === "error" ? "That didn't go through. Email me instead: " : "Rather email? "}
        <a href={`mailto:${email}`}>{email}</a>
      </p>
    </form>
  );
}
