"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function NewsletterBox({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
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
        body: JSON.stringify({
          email,
          interestArea: "All Public Health Dispatches",
          ndpaConsent
        })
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
      <div className="flex items-center gap-2.5 rounded-lg border border-emerald-800/25 bg-emerald-50 px-4 py-3 text-sm text-emerald-950">
        <CheckCircle2 className="h-4 w-4 text-emerald-800 shrink-0" />
        <span>{message}</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2.5">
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
          placeholder="Your email address"
          className="flex-1 rounded-lg border border-border-strong bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-emerald-900 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-emerald-800 disabled:opacity-60"
        >
          {status === "loading" ? "Joining..." : "Subscribe"}
        </button>
      </div>
      <label className="flex items-center gap-2 text-xs text-ink-muted cursor-pointer">
        <input
          type="checkbox"
          checked={ndpaConsent}
          onChange={(e) => setNdpaConsent(e.target.checked)}
          required
          className="rounded border-border-strong text-emerald-900 focus:ring-emerald-900"
        />
        <span>
          Agree to receive briefings under our{" "}
          <a href="/privacy-policy" className="underline hover:text-emerald-950">
            Privacy Policy
          </a>
          .
        </span>
      </label>
      {status === "error" && <p className="text-xs font-medium text-terracotta-dark">{message}</p>}
    </form>
  );
}
