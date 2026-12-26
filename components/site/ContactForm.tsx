"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL, interests } from "@/lib/site-content";
import { Arrow } from "./ui";

type Status = { kind: "idle" | "sending" | "ok" | "error"; message?: string };

const field =
  "h-11 w-full border-b border-char/25 bg-transparent px-0 text-[13px] text-char placeholder:text-char/45 transition-colors focus:border-rb focus:outline-none";

// The contact form, used by the side drawer and the /contact page.
// Posts to /api/contact.
export default function ContactForm({
  initialInterest = "",
  onNavigate,
  className = "",
}: {
  initialInterest?: string;
  onNavigate?: () => void;
  className?: string;
}) {
  const [interest, setInterest] = useState(initialInterest);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const topic = String(fd.get("interest") || "").trim();
    const message = String(fd.get("message") || "").trim();
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "contact",
          name: String(fd.get("name") || "").trim(),
          email: String(fd.get("email") || "").trim(),
          company: String(fd.get("company") || "").trim(),
          message: topic ? `Interested in: ${topic}\n\n${message}` : message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Something went wrong. Please try again.");
      setStatus({ kind: "ok" });
      form.reset();
      setInterest("");
    } catch (err) {
      setStatus({
        kind: "error",
        message: `${err instanceof Error ? err.message : "Something went wrong."} You can also email us at ${CONTACT_EMAIL}.`,
      });
    }
  }

  return (
    <form onSubmit={submit} className={`flex flex-col gap-5 ${className}`}>
      <label className="block">
        <span className="label text-char/60">Name *</span>
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="block">
        <span className="label text-char/60">Email *</span>
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="block">
        <span className="label text-char/60">Organisation</span>
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className="block">
        <span className="label text-char/60">Interested in</span>
        <select name="interest" value={interest} onChange={(e) => setInterest(e.target.value)} className={field}>
          <option value="">Choose a topic</option>
          {interests.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="label text-char/60">Message *</span>
        <textarea name="message" required rows={4} className={`${field} h-auto resize-none py-3`} />
      </label>
      <label className="flex items-start gap-3 text-[11px] leading-[1.6]">
        <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[#E7553D]" />
        <span>
          I agree to Rebellion handling my details as described in the{" "}
          <Link href="/privacy" className="underline underline-offset-2" onClick={onNavigate}>
            privacy policy
          </Link>
          .
        </span>
      </label>

      <div className="mt-2 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="label group inline-flex h-10 items-center gap-8 bg-char px-4 text-white transition-colors hover:bg-rb disabled:opacity-60"
        >
          {status.kind === "sending" ? "Sending…" : "Send message"}
          <Arrow className="h-3 w-3 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
      <p aria-live="polite" className={`text-[11.5px] ${status.kind === "error" ? "text-rb-deep" : "text-char"}`}>
        {status.kind === "ok" && "Thanks, your message is on its way. We'll reply soon."}
        {status.kind === "error" && status.message}
      </p>

    </form>
  );
}
