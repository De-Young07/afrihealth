"use client";

import React, { useState } from "react";
import { Share2, Check, MessageCircle } from "lucide-react";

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
      // Fallback no-op
    }
  }

  return (
    <div className="no-print flex flex-wrap items-center gap-2 py-3 border-y border-border">
      <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-ink-muted mr-1">
        <Share2 className="w-3.5 h-3.5" />
        Distribute:
      </span>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full bg-emerald-900 px-3.5 py-1.5 text-xs font-semibold text-ivory hover:bg-emerald-800 transition"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        <span>Share on WhatsApp</span>
      </a>
      <a
        href={xUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-full border border-border-strong bg-white px-3 py-1.5 text-xs font-medium text-ink hover:border-emerald-900 transition"
      >
        Post on X
      </a>
      <a
        href={linkedInUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-full border border-border-strong bg-white px-3 py-1.5 text-xs font-medium text-ink hover:border-emerald-900 transition"
      >
        LinkedIn
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-white px-3 py-1.5 text-xs font-medium text-ink hover:border-emerald-900 transition"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-800" />
            <span>Link Copied</span>
          </>
        ) : (
          <span>Copy Link</span>
        )}
      </button>
    </div>
  );
}
