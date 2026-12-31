"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { ENQUIRY_TYPES, submitEnquiry } from "@/lib/enquiry";

const field =
  "w-full rounded-md border border-sandal-200 bg-sandal-50 px-4 py-3.5 text-ink outline-none transition placeholder:text-muted/60 focus:border-saffron-500 focus:bg-white focus:ring-4 focus:ring-saffron-500/10";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const formEl = e.currentTarget;
    const f = new FormData(formEl);
    const get = (k: string) => String(f.get(k) ?? "");

    setError("");
    setStatus("sending");
    const message = await submitEnquiry({
      ...Object.fromEntries([...f.keys()].map((k) => [k, get(k)])),
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      type: get("type"),
      subject: get("subject"),
      message: get("message"),
    });
    setError(message);
    setStatus(message ? "idle" : "done");
    if (!message) formEl.reset();
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="sm:col-span-1">
        <span className="mb-1.5 block text-sm font-semibold text-maroon-900">Parent / Your name *</span>
        <input name="name" required maxLength={100} autoComplete="name" className={field} placeholder="Full name" />
      </label>
      <label>
        <span className="mb-1.5 block text-sm font-semibold text-maroon-900">Mobile number *</span>
        <input name="phone" type="tel" required maxLength={16} autoComplete="tel" className={field} placeholder="+91" />
      </label>
      <label>
        <span className="mb-1.5 block text-sm font-semibold text-maroon-900">Email *</span>
        <input name="email" type="email" required maxLength={100} autoComplete="email" className={field} placeholder="you@example.com" />
      </label>
      <label>
        <span className="mb-1.5 block text-sm font-semibold text-maroon-900">Enquiry type</span>
        <select name="type" className={field} defaultValue="admission">
          {ENQUIRY_TYPES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </label>
      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-sm font-semibold text-maroon-900">Subject</span>
        <input name="subject" maxLength={255} className={field} placeholder="Fees, transport, campus visit..." />
      </label>
      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-sm font-semibold text-maroon-900">Message *</span>
        <textarea name="message" required rows={5} className={field} placeholder="How can we help you?" />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-saffron-500 to-saffron-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-saffron-500/30 transition hover:-translate-y-0.5 disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send Enquiry"} <Send className="h-4 w-4" />
        </button>
        {error && <span role="alert" className="text-sm font-semibold text-red-700">{error}</span>}
        {status === "done" && <span role="status" className="text-sm font-semibold text-ganga-600">Thank you! Your enquiry has been received. We will contact you soon.</span>}
      </div>
    </form>
  );
}
