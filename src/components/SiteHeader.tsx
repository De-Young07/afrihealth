"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search } from "lucide-react";
import { BrandMark } from "./BrandMark";

const PRIMARY_NAV = [
  { label: "News", href: "/news" },
  { label: "Research", href: "/research" },
  { label: "Advocacy", href: "/advocacy" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" }
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex h-20 items-center justify-between gap-6">
          {/* Clean Brand Wordmark */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <BrandMark className="h-9 w-9" />
            <span className="font-serif text-xl sm:text-[22px] font-bold tracking-tight text-emerald-950">
              AfriHealth Watch
            </span>
          </Link>

          {/* Airy Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {PRIMARY_NAV.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-1 text-sm font-medium transition-colors ${
                    active
                      ? "text-emerald-950 border-b-2 border-terracotta font-semibold"
                      : "text-ink-muted hover:text-emerald-950"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Quiet Right Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/search"
              aria-label="Search archive"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-muted transition hover:bg-ivory-warm hover:text-emerald-950"
            >
              <Search className="h-4 w-4" />
            </Link>

            <Link
              href="/get-involved"
              className="hidden sm:inline-flex items-center rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold tracking-wide text-ivory transition hover:bg-emerald-800"
            >
              Get Involved
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex lg:hidden items-center justify-center rounded-lg border border-border px-2.5 py-2 text-ink hover:bg-ivory-warm"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Clean Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-border bg-ivory px-5 pb-6 pt-4"
        >
          <div className="flex flex-col space-y-1">
            {PRIMARY_NAV.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-ivory-warm text-emerald-950 font-semibold"
                      : "text-ink-muted hover:bg-ivory-warm hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-border pt-4">
            <Link
              href="/get-involved"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center rounded-lg bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-ivory"
            >
              Get Involved & Partner
            </Link>
            <a
              href="tel:+2348179969112"
              className="text-center font-mono text-xs text-ink-muted py-1"
            >
              +234 817 996 9112 · afrihealthwatch.com.ng
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
