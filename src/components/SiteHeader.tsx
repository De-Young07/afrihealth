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
    <header className="sticky top-0 z-40 border-b border-border/90 bg-white/95 backdrop-blur-md">
      {/* Brand Cobalt & Watch Gold Top Rule */}
      <div className="african-accent-bar w-full" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Cropped Brand Emblem + Wordmark */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <BrandMark className="h-10 w-10 transition-transform duration-150 group-hover:scale-105" />
            <span className="font-serif text-xl sm:text-[22px] font-bold tracking-tight text-emerald-950">
              AfriHealth <span className="text-emerald-800">Watch</span>
            </span>
          </Link>

          {/* User-Friendly Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-2">
            {PRIMARY_NAV.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-emerald-50 text-emerald-900 font-semibold"
                      : "text-ink-muted hover:bg-ivory hover:text-emerald-950"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-[1px] h-[3px] rounded-full bg-gold"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Clear Right Actions */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/search"
              aria-label="Search archive"
              className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3 text-xs font-medium transition ${
                pathname === "/search"
                  ? "border-emerald-900 bg-emerald-50 text-emerald-900"
                  : "border-border bg-ivory text-ink-muted hover:border-emerald-800/40 hover:text-emerald-950"
              }`}
            >
              <Search className="h-4 w-4" />
              <span className="hidden sm:inline lg:hidden xl:inline">Search</span>
            </Link>

            <Link
              href="/get-involved"
              className="hidden sm:inline-flex h-10 items-center rounded-lg bg-emerald-900 px-4 text-xs font-semibold tracking-wide text-white shadow-sm transition hover:bg-emerald-800 border-b-2 border-gold"
            >
              Get Involved
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-border bg-ivory text-emerald-950 hover:bg-emerald-50"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Instant One-Tap Horizontal Quick Navigation on Mobile / Tablet */}
      <nav
        aria-label="Quick mobile navigation"
        className="lg:hidden border-t border-border/70 bg-ivory/90"
      >
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto px-5 py-2">
          {PRIMARY_NAV.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-emerald-900 text-white ring-2 ring-gold/80"
                    : "bg-white text-ink-muted border border-border hover:text-emerald-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Clean Expanded Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-border bg-white px-5 pb-6 pt-4 shadow-lg"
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
                  className={`flex items-center justify-between rounded-lg px-3.5 py-3 text-sm font-medium ${
                    active
                      ? "bg-emerald-50 text-emerald-900 font-semibold border-l-4 border-gold"
                      : "text-ink-muted hover:bg-ivory hover:text-ink"
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-border pt-4">
            <Link
              href="/get-involved"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center rounded-lg bg-emerald-900 px-4 py-3 text-sm font-semibold text-white border-b-2 border-gold"
            >
              Get Involved &amp; Partner
            </Link>
            <a
              href="tel:+2348179969112"
              className="text-center font-mono text-xs text-ink-muted py-1.5"
            >
              +234 817 996 9112 · afrihealthwatch.com.ng
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
