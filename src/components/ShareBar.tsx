"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

export function ShareBar({
  title,
  path
}: {
  title: string;
  path: string;
}) {
  const [copied, setCopied] = useState(false);
  const canonicalUrl = `https://afrihealthwatch.com.ng${path}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${title} — AfriHealth Watch: ${canonicalUrl}`)}`;
  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(canonicalUrl)}`;
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonicalUrl)}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // No-op fallback
    }
  }

  return (
    <div className="no-print flex flex-wrap items-center gap-2.5 py-4 border-y border-border/80 text-xs">
      <span className="text-ink-subtle mr-1">Share:</span>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-md bg-emerald-900 px-3 py-1.5 font-medium text-ivory hover:bg-emerald-800 transition"
      >
        WhatsApp
      </a>
      <a
        href={xUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-md border border-border px-3 py-1.5 font-medium text-ink-muted hover:border-emerald-900 hover:text-ink transition"
      >
        X
      </a>
      <a
        href={linkedInUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-md border border-border px-3 py-1.5 font-medium text-ink-muted hover:border-emerald-900 hover:text-ink transition"
      >
        LinkedIn
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-medium text-ink-muted hover:border-emerald-900 hover:text-ink transition"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-800" />
            <span>Copied</span>
          </>
        ) : (
          <span>Copy link</span>
        )}
      </button>
    </div>
  );
}
