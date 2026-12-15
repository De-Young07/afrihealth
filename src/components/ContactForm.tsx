"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
  const [enquiryType, setEnquiryType] = useState("General Enquiry");
  const [fullName, setFullName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [companyFaxTrap, setCompanyFaxTrap] = useState("");
  const [ndpaConsent, setNdpaConsent] = useState(false);

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [referenceCode, setReferenceCode] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiryType,
          fullName,
          organisation,
          email,
          phone,
          subject,
          message,
          companyFaxTrap,
          ndpaConsent
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Please review your message fields.");
        return;
      }
      setReferenceCode(data.referenceCode);
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Network error sending message. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-700/30 bg-emerald-50 p-7 text-emerald-950">
        <CheckCircle2 className="h-8 w-8 text-emerald-800" />
        <h3 className="mt-3 font-serif text-2xl font-bold">Enquiry Logged With Our Desk</h3>
        <p className="mt-2 text-sm text-ink">
          Thank you, <strong>{fullName}</strong>. Our team will respond via <strong>{email}</strong>.
        </p>
        <p className="mt-3 inline-block rounded-lg border border-emerald-800/30 bg-white px-3.5 py-2 font-mono text-xs font-bold">
          Enquiry Reference: {referenceCode}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-editorial">
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyFaxTrap}
          onChange={(e) => setCompanyFaxTrap(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="enq-type" className="block text-xs font-mono font-semibold uppercase tracking-wider text-emerald-950">
          Desk / Enquiry Category *
        </label>
        <select
          id="enq-type"
          value={enquiryType}
          onChange={(e) => setEnquiryType(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-border-strong bg-ivory/60 px-3.5 py-2.5 text-sm font-medium text-ink focus:border-emerald-900 focus:bg-white focus:outline-none"
        >
          <option value="General Enquiry">General Enquiry</option>
          <option value="Partnership & Institutional Support">Partnership & Institutional Support</option>
          <option value="Media & Press Enquiry">Media & Press Enquiry</option>
          <option value="Research Collaboration">Research Collaboration</option>
          <option value="Editorial Correction Request">Editorial Correction Request</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="block text-xs font-semibold text-ink">
            Your Name *
          </label>
          <input
            id="enq-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="enq-org" className="block text-xs font-semibold text-ink">
            Organisation (Optional)
          </label>
          <input
            id="enq-org"
            type="text"
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-email" className="block text-xs font-semibold text-ink">
            Email Address *
          </label>
          <input
            id="enq-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="enq-phone" className="block text-xs font-semibold text-ink">
            Telephone (Optional)
          </label>
          <input
            id="enq-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="enq-subject" className="block text-xs font-semibold text-ink">
          Subject *
        </label>
        <input
          id="enq-subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="enq-msg" className="block text-xs font-semibold text-ink">
          Message *
        </label>
        <textarea
          id="enq-msg"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-2.5 rounded-xl border border-border bg-ivory p-3.5 text-xs text-ink-muted cursor-pointer">
        <input
          type="checkbox"
          required
          checked={ndpaConsent}
          onChange={(e) => setNdpaConsent(e.target.checked)}
          className="mt-0.5 rounded border-border-strong text-emerald-900"
        />
        <span>
          I consent to AfriHealth Watch processing this enquiry in accordance with the Nigeria Data Protection Act (NDPA) and our{" "}
          <a href="/privacy-policy" className="underline text-emerald-900">
            Privacy Policy
          </a>
          .
        </span>
      </label>

      {status === "error" && (
        <p className="rounded-lg bg-terracotta-light px-3.5 py-2 text-xs font-semibold text-terracotta-dark">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-sm font-semibold text-ivory hover:bg-emerald-800 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        <span>{status === "submitting" ? "Sending Enquiry..." : "Send Official Enquiry"}</span>
      </button>
    </form>
  );
}
