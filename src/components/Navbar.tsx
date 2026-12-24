"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "/projects", label: "Work" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/open-source", label: "Open Source" },
  { href: "/writing", label: "Writing" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const openPalette = () => {
    window.dispatchEvent(new Event("open-command-palette"));
  };

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 border-b border-outline-variant/40 backdrop-blur-xl transition-colors"
      style={{ backgroundColor: "var(--nav-bg)" }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-sm sm:text-base font-bold tracking-[0.06em] uppercase text-on-surface whitespace-nowrap hover:opacity-80 transition-opacity"
        >
          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
          {PROFILE.brandUpper}
        </Link>

        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "text-on-surface"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-surface-container border border-outline-variant/60 -z-10"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open Command Palette"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-outline-variant/70 bg-surface-container-low/80 px-2.5 py-1.5 font-mono text-xs text-on-surface-variant hover:text-on-surface hover:border-cyan-400/50 transition-colors cursor-pointer"
          >
            <Command className="h-3.5 w-3.5 text-cyan-400" />
            <span className="text-[11px]">⌘K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "light"
                ? "Switch to dark mode"
                : "Switch to light mode"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-outline-variant/60 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
          >
            {mounted && theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4 text-amber-300" />
            )}
          </button>

          <Link
            href="/resume"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-primary text-on-primary px-4 py-2 text-xs font-mono font-semibold tracking-wider uppercase hover:opacity-90 transition-opacity"
          >
            Resume
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-outline-variant/60 text-on-surface cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-outline-variant/40 bg-surface/95 backdrop-blur-xl px-4 py-4 space-y-1.5">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openPalette();
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-outline-variant px-3 py-2.5 text-xs font-mono text-on-surface"
            >
              <Command className="h-3.5 w-3.5 text-cyan-400" />
              Search ⌘K
            </button>
            <Link
              href="/resume"
              onClick={() => setMobileOpen(false)}
              className="flex-1 inline-flex items-center justify-center rounded-lg bg-primary text-on-primary px-4 py-2.5 text-xs font-mono font-semibold tracking-wider uppercase"
            >
              Resume
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
