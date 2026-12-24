"use client";

import React from "react";
import {
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { Marquee } from "@/components/magicui/marquee";
import { TECH_STACK } from "@/data/portfolio";

const ARCHITECTURE_SIGNALS = [
  { label: "21-Table Supabase RLS", accent: "text-emerald-400", icon: Database },
  { label: "SSRF-Protected Health Check", accent: "text-cyan-400", icon: ShieldCheck },
  { label: "Offline TF-IDF / BM25 RAG", accent: "text-indigo-400", icon: Sparkles },
  { label: "Mermaid GitDiagram Engine", accent: "text-emerald-400", icon: GitBranch },
  { label: "Wayback 1996–2026 CDX API", accent: "text-amber-400", icon: Globe },
  { label: "Vitest & Pytest Verified", accent: "text-cyan-400", icon: Zap },
  { label: "Daily GitHub Actions Sync", accent: "text-indigo-400", icon: Cpu },
  { label: "Next.js 16 App Router", accent: "text-emerald-400", icon: Layers },
];

export function TechMarqueeSection() {
  return (
    <section className="relative bg-surface-container-low/70 border-b border-outline-variant/40 py-10 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-cyan-400" />
          <span className="text-label-caps text-on-surface-variant">
            MAGIC UI STACK &amp; SYSTEM SIGNALS
          </span>
        </div>
        <span className="hidden sm:inline-flex font-mono text-[11px] text-on-surface-variant">
          Hover to pause · Dual-track stream
        </span>
      </div>

      {/* Masked infinite marquee container */}
      <div className="relative flex flex-col gap-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <Marquee pauseOnHover className="[--duration:34s]">
          {TECH_STACK.map((tech) => (
            <div
              key={tech}
              className="flex items-center gap-2.5 rounded-full border border-outline-variant/60 bg-surface-container-lowest/90 px-4 py-2 shadow-sm hover:border-cyan-400/50 transition-colors"
            >
              <Terminal className="h-3.5 w-3.5 text-cyan-400" />
              <span className="font-mono text-xs font-medium text-on-surface whitespace-nowrap">
                {tech}
              </span>
            </div>
          ))}
        </Marquee>

        <Marquee reverse pauseOnHover className="[--duration:40s]">
          {ARCHITECTURE_SIGNALS.map((sig) => {
            const Icon = sig.icon;
            return (
              <div
                key={sig.label}
                className="flex items-center gap-2.5 rounded-full border border-outline-variant/50 bg-surface/80 px-4 py-2 hover:border-emerald-400/50 transition-colors"
              >
                <Icon className={`h-3.5 w-3.5 ${sig.accent}`} />
                <span className="font-mono text-xs text-on-surface-variant whitespace-nowrap">
                  {sig.label}
                </span>
              </div>
            );
          })}
        </Marquee>
      </div>
    </section>
  );
}
