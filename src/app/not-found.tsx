import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
        404 · Record Not Found
      </p>
      <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-emerald-950">
        We Could Not Find That Page
      </h1>
      <p className="mt-3 text-sm text-ink-muted">
        The article, publication, or page you requested may have moved or is currently undergoing editorial review.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-emerald-800"
        >
          Return to Homepage
        </Link>
        <Link
          href="/search"
          className="rounded-lg border border-border-strong bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:border-emerald-900"
        >
          Search Archive
        </Link>
      </div>
    </div>
  );
}
