"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { ApplicationTrack } from "@/lib/types";

const TRACKS: ApplicationTrack[] = [
  "Volunteer",
  "Internship Position",
  "Health Reporter / Writer",
  "State Chapter Participation",
  "Institutional Partnership & Support"
];

export function ApplicationForm({ defaultTrack }: { defaultTrack?: ApplicationTrack }) {
  const [track, setTrack] = useState<ApplicationTrack>(defaultTrack || "Volunteer");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [countryCode, setCountryCode] = useState("NG");
  const [regionName, setRegionName] = useState("");
  const [backgroundSummary, setBackgroundSummary] = useState("");
  const [portfolioOrLinkedIn, setPortfolioOrLinkedIn] = useState("");
  const [websiteUrlTrap, setWebsiteUrlTrap] = useState("");
  const [ndpaConsent, setNdpaConsent] = useState(false);

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [referenceCode, setReferenceCode] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          track,
          fullName,
          email,
          phone,
          organisation,
          countryCode,
          regionName,
          backgroundSummary,
          portfolioOrLinkedIn,
          websiteUrlTrap,
          ndpaConsent
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Please check your inputs and try again.");
        return;
      }
      setReferenceCode(data.referenceCode);
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Network error submitting your application. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-700/30 bg-emerald-50 p-7 text-emerald-950">
        <CheckCircle2 className="h-8 w-8 text-emerald-800" />
        <h3 className="mt-3 font-serif text-2xl font-bold">
          Submission Received & Logged
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink">
          Thank you, <strong>{fullName}</strong>. Your <strong>{track}</strong> submission has been received by the AfriHealth Watch coordination desk.
        </p>
        <p className="mt-3 inline-block rounded-lg border border-emerald-800/30 bg-white px-3.5 py-2 font-mono text-xs font-bold text-emerald-950">
          Tracking Reference: {referenceCode}
        </p>
        <div className="mt-5">
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setFullName("");
              setEmail("");
              setPhone("");
              setBackgroundSummary("");
            }}
            className="text-xs font-semibold text-emerald-900 underline"
          >
            Submit another application
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-editorial">
      {/* Honeypot field hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="websiteUrlTrap">Leave empty</label>
        <input
          id="websiteUrlTrap"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrlTrap}
          onChange={(e) => setWebsiteUrlTrap(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="app-track" className="block text-xs font-mono font-semibold uppercase tracking-wider text-emerald-950">
          Participation or Partnership Track *
        </label>
        <select
          id="app-track"
          value={track}
          onChange={(e) => setTrack(e.target.value as ApplicationTrack)}
          className="mt-1.5 w-full rounded-lg border border-border-strong bg-ivory/60 px-3.5 py-2.5 text-sm font-medium text-ink focus:border-emerald-900 focus:bg-white focus:outline-none"
        >
          {TRACKS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="app-name" className="block text-xs font-semibold text-ink">
            Full Name *
          </label>
          <input
            id="app-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Amina Bello"
            className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="app-email" className="block text-xs font-semibold text-ink">
            Email Address *
          </label>
          <input
            id="app-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.org"
            className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="app-phone" className="block text-xs font-semibold text-ink">
            Phone / WhatsApp Number *
          </label>
          <input
            id="app-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+234 800 000 0000"
            className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="app-org" className="block text-xs font-semibold text-ink">
            Institution / University / Organisation (Optional)
          </label>
          <input
            id="app-org"
            type="text"
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            placeholder="e.g. University of Ibadan / NGO"
            className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="app-country" className="block text-xs font-semibold text-ink">
            Country *
          </label>
          <select
            id="app-country"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            className="mt-1 w-full rounded-lg border border-border-strong bg-white px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none"
          >
            <option value="NG">Nigeria (NG)</option>
            <option value="GH">Ghana (GH)</option>
            <option value="KE">Kenya (KE)</option>
            <option value="RW">Rwanda (RW)</option>
            <option value="ZA">South Africa (ZA)</option>
            <option value="OTHER-AFRICA">Other African Country</option>
          </select>
        </div>
        <div>
          <label htmlFor="app-region" className="block text-xs font-semibold text-ink">
            State / Region / Province *
          </label>
          <input
            id="app-region"
            type="text"
            required
            value={regionName}
            onChange={(e) => setRegionName(e.target.value)}
            placeholder="e.g. FCT Abuja, Lagos, Kano, Greater Accra..."
            className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="app-link" className="block text-xs font-semibold text-ink">
          LinkedIn Profile, Published Clips, or Institutional Website (Optional)
        </label>
        <input
          id="app-link"
          type="url"
          value={portfolioOrLinkedIn}
          onChange={(e) => setPortfolioOrLinkedIn(e.target.value)}
          placeholder="https://..."
          className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="app-summary" className="block text-xs font-semibold text-ink">
          Background, Public Health Interest, or Proposed Partnership *
        </label>
        <textarea
          id="app-summary"
          rows={4}
          required
          value={backgroundSummary}
          onChange={(e) => setBackgroundSummary(e.target.value)}
          placeholder="Tell us briefly about your public health, journalism, research, or community experience—or how your institution would like to partner or support AfriHealth Watch..."
          className="mt-1 w-full rounded-lg border border-border-strong px-3.5 py-2.5 text-sm focus:border-emerald-900 focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-2.5 rounded-xl border border-border bg-ivory p-3.5 text-xs text-ink-muted cursor-pointer">
        <input
          type="checkbox"
          required
          checked={ndpaConsent}
          onChange={(e) => setNdpaConsent(e.target.checked)}
          className="mt-0.5 rounded border-border-strong text-emerald-900 focus:ring-emerald-900"
        />
        <span>
          <strong>NDPA Data Protection Consent:</strong> I consent to AfriHealth Watch storing and processing the personal details submitted in this form solely for evaluating my application or partnership enquiry, in compliance with the Nigeria Data Protection Act (NDPA) and our{" "}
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
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-emerald-800 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        <span>{status === "submitting" ? "Submitting Securely..." : "Submit Application / Partnership Interest"}</span>
      </button>
    </form>
  );
}
