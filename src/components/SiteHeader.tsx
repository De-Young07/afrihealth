"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Search,
  Phone,
  ShieldCheck,
  Lock,
  Handshake
} from "lucide-react";
import { BrandMark } from "./BrandMark";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Health News", href: "/news" },
  { label: "Research & Policy", href: "/research" },
  { label: "Advocacy", href: "/advocacy" },
  { label: "Projects", href: "/projects" },
  { label: "Our Team", href: "/team" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Contact", href: "/contact" }
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-ivory/95 backdrop-blur-md">
      <div className="african-accent-bar w-full" />

      {/* Top Editorial Utility Bar */}
      <div className="border-b border-border/70 bg-ivory-warm text-xs text-ink-muted">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-900">
              <ShieldCheck className="h-3.5 w-3.5 text-terracotta" />
              <span>Clinically & Editorially Reviewed Journalism</span>
            </span>
            <span className="hidden md:inline text-border-strong">|</span>
            <span className="hidden md:inline font-mono text-[11px]">
              afrihealthwatch.com.ng · Pan-African Public Health Desk
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:+2348179969112"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink hover:text-emerald-900"
            >
              <Phone className="h-3 w-3 text-emerald-800" />
              <span>+234 817 996 9112</span>
            </a>
            <Link
              href="/search"
              className="inline-flex items-center gap-1 font-medium text-ink hover:text-emerald-900"
              aria-label="Search AfriHealth Watch archive"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Archive Search</span>
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 rounded border border-border-strong bg-white/80 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-950 hover:border-emerald-900"
            >
              <Lock className="h-3 w-3" />
              <span>Editorial CMS</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Masthead */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3.5">
          <Link href="/" className="flex items-center gap-3 group">
            <BrandMark className="h-11 w-11 shrink-0 transition-transform group-hover:scale-[1.02]" />
            <div>
              <span className="block font-serif text-xl sm:text-2xl font-bold tracking-tight text-emerald-950 leading-none">
                AfriHealth Watch
              </span>
              <span className="mt-1 block text-[11px] font-medium tracking-wide text-ink-muted">
                Informing Africa · Advancing Health · Strengthening Advocacy
              </span>
            </div>
          </Link>

          <div className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-2.5 py-1.5 text-sm font-medium transition ${
                    active
                      ? "bg-emerald-900 text-ivory"
                      : "text-ink hover:bg-ivory-warm hover:text-emerald-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/get-involved#partner"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-terracotta px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition hover:bg-terracotta-dark"
            >
              <Handshake className="h-3.5 w-3.5" />
              <span>Partner & Support</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex xl:hidden items-center justify-center rounded-lg border border-border-strong bg-white p-2 text-ink hover:bg-ivory-warm"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="xl:hidden border-t border-border bg-ivory px-4 pb-5 pt-3 shadow-lg"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-emerald-900 text-ivory"
                      : "text-ink hover:bg-ivory-warm"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3">
            <Link
              href="/get-involved#partner"
              onClick={() => setMobileOpen(false)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-terracotta px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
            >
              <Handshake className="h-4 w-4" />
              <span>Partner & Support Our Work</span>
            </Link>
            <Link
              href="/search"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border-strong bg-white px-4 py-2.5 text-xs font-semibold text-ink"
            >
              <Search className="h-4 w-4" />
              <span>Search Archive</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
