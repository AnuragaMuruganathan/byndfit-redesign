"use client";

import { useRef, useState } from "react";
import { wa } from "@/lib/content";

type Missing = { name: boolean; message: boolean };

/** Short enquiry form that opens a pre-filled WhatsApp chat with BYND. */
export default function ContactForm() {
  const [missing, setMissing] = useState<Missing>({ name: false, message: false });
  const nameRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);
  const hasError = missing.name || missing.message;

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const message = String(data.get("message") || "").trim();
    const source = String(data.get("source") || "");
    const next = { name: !name, message: !message };
    setMissing(next);
    if (next.name) return nameRef.current?.focus();
    if (next.message) return msgRef.current?.focus();
    const heard = source ? ` (Found you via ${source}.)` : "";
    window.open(wa(`Hi BYND, I'm ${name}. ${message}${heard}`), "_blank", "noopener,noreferrer");
  };

  const field =
    "w-full rounded-[4px] border border-line bg-tile-2 px-4 text-[16px] font-normal text-ink placeholder:text-muted/70 transition-colors focus:border-lime focus:outline-none aria-[invalid=true]:border-lime";
  const label = "text-[14px] font-semibold text-lime";
  const errorText = missing.name && missing.message
    ? "Please add your name and a short message."
    : missing.name
      ? "Please add your name."
      : "Please add a short message.";

  return (
    <form onSubmit={onSubmit} noValidate className="flex min-h-0 flex-1 flex-col gap-[var(--seam)]">
      <div className="grid shrink-0 grid-cols-1 gap-[var(--seam)] sm:grid-cols-2">
        <label className={`${label} grid gap-1`} htmlFor="c-name">
          Name
          <input
            ref={nameRef}
            id="c-name"
            name="name"
            autoComplete="name"
            placeholder="Alex Smith…"
            aria-invalid={missing.name}
            aria-describedby={missing.name ? "contact-error" : undefined}
            onInput={() => missing.name && setMissing((m) => ({ ...m, name: false }))}
            className={`${field} h-12`}
          />
        </label>
        <label className={`${label} grid gap-1`} htmlFor="c-source">
          How did you hear about us?
          <select id="c-source" name="source" defaultValue="" className={`${field} h-12 cursor-pointer`}>
            <option value="">Select one</option>
            <option>Google Search</option>
            <option>Instagram</option>
            <option>Friends</option>
          </select>
        </label>
      </div>
      <label className={label} htmlFor="c-msg">Message</label>
      <textarea
        ref={msgRef}
        id="c-msg"
        name="message"
        autoComplete="off"
        placeholder="I'd like to try a class this week…"
        aria-invalid={missing.message}
        aria-describedby={missing.message ? "contact-error" : undefined}
        onInput={() => missing.message && setMissing((m) => ({ ...m, message: false }))}
        className={`${field} min-h-[96px] flex-1 lg:min-h-[44px] resize-none py-3`}
      />
      {hasError && (
        <p id="contact-error" role="alert" className="text-[14px] text-lime">
          {errorText}
        </p>
      )}
      <button type="submit" className="btn btn-lime mt-1 shrink-0 justify-between">
        Send on WhatsApp <span className="arrow" aria-hidden>→</span>
      </button>
    </form>
  );
}
