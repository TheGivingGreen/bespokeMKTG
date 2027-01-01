"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// On bespoke-mktg.com the button opens this form and the inquiry lands in the
// Bespoke MKTG Leads database in Notion. On the GitHub Pages copy (no server)
// and whenever scripts fail, the link simply opens an email.
const onGitHubPages = Boolean(process.env.NEXT_PUBLIC_BASE_PATH);
const EMAIL = "ozzie@bespoke-mktg.com";

type Props = {
  href: string;
  className?: string;
  service?: string;
  page: string;
  children: ReactNode;
};

type State = "idle" | "sending" | "sent" | "error";

export function LeadButton({ href, className, service, page, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opened = useRef(0);
  const [state, setState] = useState<State>("idle");
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => {
      document.documentElement.classList.remove("lead-open");
      if (state === "sent") setState("idle");
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, [state]);

  const open = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onGitHubPages || !dialog.current?.showModal) return;
    event.preventDefault();
    opened.current = Date.now();
    setMissing(false);
    if (state !== "sending") setState("idle");
    document.documentElement.classList.add("lead-open");
    dialog.current.showModal();
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!data.name?.trim() || !data.message?.trim() || (!data.email?.trim() && !data.phone?.trim())) {
      setMissing(true);
      return;
    }
    setMissing(false);
    setState("sending");
    try {
      const res = await fetch("/.netlify/functions/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, service, page, elapsed: Date.now() - opened.current }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.ok) throw new Error("not saved");
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  };

  return (
    <>
      <a className={className} href={href} onClick={open}>
        {children}
      </a>
      {!onGitHubPages && (
        <dialog ref={dialog} className="lead-dialog" aria-labelledby={`lead-title-${page}`}>
          <button type="button" className="lead-close" aria-label="Close" onClick={() => dialog.current?.close()}>
            <span aria-hidden="true" />
          </button>
          {state === "sent" ? (
            <div className="lead-done" role="status">
              <h2 id={`lead-title-${page}`}>Got it.</h2>
              <p>I&apos;ll be in touch.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h2 id={`lead-title-${page}`}>{children}</h2>
              <label>
                <span>Name</span>
                <input name="name" autoComplete="name" required maxLength={120} />
              </label>
              <label>
                <span>Venue or business</span>
                <input name="business" autoComplete="organization" maxLength={160} />
              </label>
              <div className="lead-row">
                <label>
                  <span>Email</span>
                  <input name="email" type="email" autoComplete="email" inputMode="email" maxLength={160} />
                </label>
                <label>
                  <span>Phone</span>
                  <input name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={40} />
                </label>
              </div>
              <label>
                <span>What isn&apos;t working?</span>
                <textarea name="message" rows={4} required maxLength={1900} />
              </label>
              <label className="lead-trap" aria-hidden="true">
                <span>Leave this empty</span>
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              {missing && <p className="lead-note" role="alert">I need your name, a way to reach you and a line about what isn&apos;t working.</p>}
              {state === "error" && (
                <p className="lead-note" role="alert">
                  That didn&apos;t go through. Email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </p>
              )}
              <button type="submit" className="lead-send" disabled={state === "sending"}>
                {state === "sending" ? "Sending" : "Send"}
                <span className="ui-arrow ui-arrow-horizontal" aria-hidden="true" />
              </button>
            </form>
          )}
        </dialog>
      )}
    </>
  );
}
