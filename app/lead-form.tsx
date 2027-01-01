"use client";

import { useEffect, useRef, useState, type FocusEvent, type FormEvent, type ReactNode } from "react";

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

// The page an inquiry came from. The keys match the "Inquiry page" options in the Notion leads database.
const pages = {
  Homepage: {
    subject: "New website lead (%{submissionId})",
    button: "Send it",
    promise: null,
    sent: "Your message came straight to me. I'll be in touch.",
  },
  // A request until there is a real scheduling link, so nothing here may sound like a confirmed time.
  "Promotional Director": {
    subject: "New walkthrough request (%{submissionId})",
    button: "Request a 30-minute walkthrough",
    promise: "This is a request. I'll get back to you to set a time.",
    sent: "Your request came straight to me. I'll be in touch to set a time.",
  },
};

type Control = HTMLInputElement | HTMLTextAreaElement;

function problemWith(field: Control) {
  if (field.validity.valid) return "";
  if (field.name === "name") return "I need a name.";
  if (field.name === "email") return field.validity.valueMissing ? "I need an email to reach you." : "That email doesn't look right.";
  return "Give me something to go on.";
}

function Field({ name, label, optional, error, wide, children }: {
  name: string;
  label: string;
  optional?: boolean;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`lead-field lead-${name}${wide ? " lead-wide" : ""}`} data-error={error ? "" : undefined}>
      <label htmlFor={`lead-${name}`}>
        {label}
        {optional ? <small> optional</small> : null}
      </label>
      <div className="lead-line">{children}</div>
      {error ? <p className="lead-problem" id={`lead-${name}-problem`}>{error}</p> : null}
    </div>
  );
}

export function LeadForm({ page }: { page: keyof typeof pages }) {
  const copy = pages[page];
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [heard, setHeard] = useState("");
  const sentRef = useRef<HTMLDivElement>(null);

  // The form disappears on success, so move focus to the message that replaces it.
  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  const setProblem = (field: Control) =>
    setErrors((current) => ({ ...current, [field.name]: problemWith(field) }));

  // The browser still decides what is valid; this only replaces its pop-up with our own line.
  function handleInvalid(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const field = event.target as Control;
    setProblem(field);
    if (field === event.currentTarget.querySelector(":is(input,textarea):invalid")) field.focus();
  }

  // Check a field after someone leaves it, never while they are still typing.
  function handleBlur(event: FocusEvent<HTMLFormElement>) {
    const field = event.target as unknown as Control;
    if (field.name === "email" && field.value) setProblem(field);
  }

  function handleInput(event: FormEvent<HTMLFormElement>) {
    const field = event.target as Control;
    if (errors[field.name] && field.validity.valid) setProblem(field);
  }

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
        <p>{copy.sent}</p>
      </div>
    );
  }

  const control = (name: string) => ({
    id: `lead-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `lead-${name}-problem` : undefined,
  });

  return (
    <form
      className="lead-form"
      name="lead"
      method="POST"
      onSubmit={handleSubmit}
      onInvalidCapture={handleInvalid}
      onBlur={handleBlur}
      onInput={handleInput}
    >
      <input type="hidden" name="form-name" value="lead" />
      <input type="hidden" name="subject" value={copy.subject} />
      <input type="hidden" name="page" value={page} />
      <p hidden>
        <label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </p>

      <Field name="message" label="What are we getting into?" error={errors.message} wide>
        <textarea {...control("message")} rows={2} maxLength={1900} required />
      </Field>
      <Field name="name" label="Name" error={errors.name}>
        <input {...control("name")} type="text" autoComplete="name" maxLength={120} required />
      </Field>
      <Field name="business" label="Business" optional>
        <input {...control("business")} type="text" autoComplete="organization" maxLength={160} />
      </Field>
      <Field name="email" label="Email" error={errors.email}>
        <input {...control("email")} type="email" autoComplete="email" maxLength={200} required />
      </Field>
      <Field name="phone" label="Phone" optional>
        <input {...control("phone")} type="tel" autoComplete="tel" maxLength={40} />
      </Field>

      <fieldset className="lead-field lead-heard lead-wide">
        <legend>How did you hear about me?<small> optional</small></legend>
        <div className="lead-choices">
          {heardOptions.map((option) => (
            <label key={option.value}>
              <input
                type="radio"
                name="heard"
                value={option.value}
                checked={heard === option.value}
                onChange={() => setHeard(option.value)}
                // A second press clears the choice, because the question is optional.
                onClick={() => heard === option.value && setHeard("")}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="lead-send lead-wide">
        <button type="submit" aria-disabled={status === "sending"}>
          {status === "sending" ? "Sending" : copy.button}
          <span className="ui-arrow ui-arrow-horizontal" aria-hidden="true" />
        </button>
        {status === "error" ? (
          <div className="lead-failed" role="alert">
            <strong>That didn&apos;t go through.</strong>
            <p>Email me instead: <a href={`mailto:${email}`}>{email}</a></p>
          </div>
        ) : (
          <div className="lead-note">
            {copy.promise ? <p>{copy.promise}</p> : null}
            <p>Rather email? <a href={`mailto:${email}`}>{email}</a></p>
          </div>
        )}
      </div>
    </form>
  );
}
