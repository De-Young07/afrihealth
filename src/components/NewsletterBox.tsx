"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, ArrowRight } from "lucide-react";

export function NewsletterBox({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [interestArea, setInterestArea] = useState("All Public Health Dispatches");
  const [ndpaConsent, setNdpaConsent] = useState(true);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, interestArea, ndpaConsent })
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to subscribe.");
        return;
      }
      setStatus("success");
      setMessage(data.message || "Subscribed to AfriHealth Watch dispatches.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-emerald-700/30 bg-emerald-50 p-5 text-emerald-950">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">{message}</p>
            <p className="text-xs text-ink-muted mt-1">
              Low-bandwidth plain-text & HTML dispatches sent weekly from afrihealthwatch.com.ng.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {!compact && (
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-terracotta font-semibold">
          <Mail className="w-3.5 h-3.5" />
          <span>Weekly African Public Health Dispatch</span>
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <label htmlFor={compact ? "footer-nl-email" : "main-nl-email"} className="sr-only">
          Email address
        </label>
        <input
          id={compact ? "footer-nl-email" : "main-nl-email"}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address..."
          className="flex-1 rounded-lg border border-border-strong bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-900/20"
        />
        {!compact && (
          <select
            aria-label="Dispatch focus area"
            value={interestArea}
            onChange={(e) => setInterestArea(e.target.value)}
            className="rounded-lg border border-border-strong bg-white px-3 py-2.5 text-sm text-ink focus:border-emerald-900 focus:outline-none"
          >
            <option value="All Public Health Dispatches">All Dispatches</option>
            <option value="Investigative Journalism">Investigative Journalism</option>
            <option value="Research & Policy Briefs">Research & Policy Briefs</option>
            <option value="Advocacy & Opportunities">Advocacy & Opportunities</option>
          </select>
        )}
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-emerald-800 disabled:opacity-60"
        >
          <span>{status === "loading" ? "Subscribing..." : "Subscribe"}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <label className="flex items-start gap-2 text-xs text-ink-muted cursor-pointer">
        <input
          type="checkbox"
          checked={ndpaConsent}
          onChange={(e) => setNdpaConsent(e.target.checked)}
          required
          className="mt-0.5 rounded border-border-strong text-emerald-900 focus:ring-emerald-900"
        />
        <span>
          I consent to receive public health journalism and policy updates in accordance with the{" "}
          <a href="/privacy-policy" className="underline hover:text-emerald-900">
            NDPA Privacy Policy
          </a>
          . Unsubscribe anytime.
        </span>
      </label>
      {status === "error" && <p className="text-xs font-medium text-terracotta-dark">{message}</p>}
    </form>
  );
}
