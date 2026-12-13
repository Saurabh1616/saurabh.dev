"use client";

import React, { useState } from "react";
import {
  Activity,
  AlertTriangle,
  Calendar,
  CheckCircle2,
  CreditCard,
  Database,
  FileSpreadsheet,
  FileText,
  GitBranch,
  GraduationCap,
  History,
  Lock,
  ShieldCheck,
  Terminal,
} from "lucide-react";

export function GitDevHuntWidget() {
  const [tab, setTab] = useState<"radar" | "diagram" | "ai">("radar");
  const [preset, setPreset] = useState<"viral" | "rising" | "devtools">("viral");

  const repos = {
    viral: [
      { name: "vercel/next.js", lang: "TypeScript", stars: "130k", badge: "Viral" },
      { name: "deepseek-ai/DeepSeek-R1", lang: "Python", stars: "89k", badge: "Trending" },
    ],
    rising: [
      { name: "browser-use/browser-use", lang: "Python", stars: "48k", badge: "Rising 48h" },
      { name: "modelcontextprotocol/servers", lang: "TypeScript", stars: "34k", badge: "Rising 48h" },
    ],
    devtools: [
      { name: "astral-sh/uv", lang: "Rust", stars: "46k", badge: "DevTools" },
      { name: "biomejs/biome", lang: "Rust", stars: "18k", badge: "DevTools" },
    ],
  }[preset];

  return (
    <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/50 bg-surface-container px-4 py-3">
        <div className="flex items-center gap-2">
          <GitBranch className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-semibold text-on-surface">
            DevHunt Workbench
          </span>
        </div>
        <div className="flex items-center gap-1 font-mono text-[11px]">
          {[
            { id: "radar", label: "Radar" },
            { id: "diagram", label: "GitDiagram" },
            { id: "ai", label: "AI Breakdown" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`px-2.5 py-1 transition-colors cursor-pointer ${
                tab === item.id
                  ? "bg-primary text-on-primary font-semibold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {tab === "radar" && (
          <>
            <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
              {[
                { id: "viral", label: "Viral" },
                { id: "rising", label: "Rising 48h" },
                { id: "devtools", label: "Helpful DevTools" },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPreset(p.id as typeof preset)}
                  className={`border px-2.5 py-1 cursor-pointer ${
                    preset === p.id
                      ? "bg-primary text-on-primary border-primary font-semibold"
                      : "border-outline-variant text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="space-y-2">
              {repos.map((r) => (
                <div
                  key={r.name}
                  className="flex items-center justify-between border border-outline-variant/50 bg-surface p-3"
                >
                  <div>
                    <div className="font-mono text-xs font-semibold text-on-surface">
                      {r.name}
                    </div>
                    <div className="font-mono text-[11px] text-on-surface-variant mt-0.5">
                      {r.lang} · 10-min REST cache active
                    </div>
                  </div>
                  <div className="text-right font-mono">
                    <div className="text-xs font-semibold text-amber-300">
                      ★ {r.stars}
                    </div>
                    <div className="text-[10px] text-emerald-400">{r.badge}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "diagram" && (
          <div className="border border-outline-variant/50 bg-surface p-3.5 font-mono text-[11px] space-y-2">
            <div className="flex items-center justify-between text-emerald-400">
              <span>flowchart TD · Clickable Nodes</span>
              <span>Export SVG</span>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1 text-center">
              <div className="border border-outline-variant p-2 text-on-surface">
                app/page.tsx
              </div>
              <div className="border border-emerald-400/50 p-2 text-emerald-400">
                lib/github.ts
              </div>
              <div className="border border-outline-variant p-2 text-on-surface">
                Mermaid SVG
              </div>
            </div>
            <div className="text-on-surface-variant text-[10px] pt-1">
              Click any diagram node to jump directly to its source file in the tree.
            </div>
          </div>
        )}

        {tab === "ai" && (
          <div className="border border-outline-variant/50 bg-surface p-3.5 space-y-2 text-xs">
            <div className="flex items-center justify-between font-mono text-[10px] text-emerald-400">
              <span>EXPLAIN LIKE I&apos;M A BEGINNER</span>
              <span>Deterministic Fallback</span>
            </div>
            <p className="text-on-surface-variant leading-relaxed">
              Summarizes purpose, why developers star the repo, setup commands,
              and architecture layers using Gemini/Groq/OpenAI or local README parsing.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function WebHistoryWidget() {
  const [era, setEra] = useState<"1996" | "2004" | "2015" | "2026">("2004");

  const snapshots = {
    "1996": {
      site: "yahoo.com",
      captures: "412 snapshots",
      note: "Static HTML text directory · 14 KB total payload · No CSS",
    },
    "2004": {
      site: "google.com",
      captures: "3,840 snapshots",
      note: "Classic tabular search homepage · Web, Images, Groups, Directory",
    },
    "2015": {
      site: "github.com",
      captures: "12,910 snapshots",
      note: "Responsive Octocat landing · Early open-source collaboration era",
    },
    "2026": {
      site: "vercel.com",
      captures: "28,400 snapshots",
      note: "Modern edge cloud UI · Live archive playback via if_ iframe",
    },
  }[era];

  return (
    <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low overflow-hidden">
      <div className="flex items-center justify-between border-b border-outline-variant/50 bg-surface-container px-4 py-3">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-semibold text-on-surface">
            Internet Time Machine
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400">
          Wayback CDX · 1996–2026
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-4 gap-1.5 font-mono text-[11px]">
          {(["1996", "2004", "2015", "2026"] as const).map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setEra(yr)}
              className={`border py-1.5 cursor-pointer transition-colors ${
                era === yr
                  ? "bg-primary text-on-primary border-primary font-semibold"
                  : "border-outline-variant text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {yr}
            </button>
          ))}
        </div>

        <div className="border border-outline-variant/50 bg-surface p-3.5 space-y-2">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-on-surface font-semibold">
              web.archive.org/web/{era}*/{snapshots.site}
            </span>
            <span className="text-emerald-400 text-[11px]">
              {snapshots.captures}
            </span>
          </div>
          <p className="text-xs text-on-surface-variant">{snapshots.note}</p>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-on-surface-variant">
          <span>Proxy: /api/sparkline + /api/cdx</span>
          <span className="text-emerald-400">Sandboxed if_ Frame</span>
        </div>
      </div>
    </div>
  );
}

export function CardScopeWidget() {
  const [tab, setTab] = useState<"engine" | "radar" | "schema">("engine");
  const [monthlySpend, setMonthlySpend] = useState(45000);

  const sbiCashback = Math.round(Math.min(monthlySpend * 0.05, 5000) * 12 - 1179);
  const hdfcMillennia = Math.round(Math.min(monthlySpend * 0.032, 3000) * 12 - 1180);
  const axisAtlas = Math.round(monthlySpend * 0.04 * 12 - 5900);

  return (
    <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/50 bg-surface-container px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-6 w-6 items-center justify-center bg-primary text-on-primary text-xs font-bold">
            C
          </div>
          <div>
            <div className="text-xs font-semibold text-on-surface">
              CardScope India Engine
            </div>
            <div className="font-mono text-[10px] text-on-surface-variant">
              173 cards · Deterministic ₹ math
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 font-mono text-[11px]">
          {[
            { id: "engine", label: "Rewards" },
            { id: "radar", label: "Devaluations" },
            { id: "schema", label: "Supabase" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`px-2.5 py-1 transition-colors cursor-pointer ${
                tab === item.id
                  ? "bg-primary text-on-primary font-semibold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {tab === "engine" && (
          <>
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-on-surface-variant">
                MONTHLY ONLINE + TRAVEL SPEND
              </span>
              <span className="font-mono font-semibold text-emerald-400">
                ₹{monthlySpend.toLocaleString("en-IN")}/mo
              </span>
            </div>
            <input
              type="range"
              min={15000}
              max={120000}
              step={5000}
              value={monthlySpend}
              onChange={(e) => setMonthlySpend(Number(e.target.value))}
              aria-label="Monthly spend simulator"
              className="w-full accent-emerald-400 cursor-pointer"
            />
            <div className="space-y-2.5 pt-1">
              {[
                {
                  name: "SBI Cashback Card",
                  rule: "5% online cap ₹5k/mo · Fee ₹999+GST",
                  net: sbiCashback,
                  badge: "Tier 1 MITC",
                },
                {
                  name: "Axis Bank Atlas",
                  rule: "2 EDGE Miles/₹100 · Travel transfer 1:2",
                  net: axisAtlas,
                  badge: "Milestone",
                },
                {
                  name: "HDFC Millennia",
                  rule: "5% partner merchants · Cap ₹1k/cycle",
                  net: hdfcMillennia,
                  badge: "Verified",
                },
              ].map((card) => (
                <div
                  key={card.name}
                  className="flex items-center justify-between border border-outline-variant/50 bg-surface p-3"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-on-surface">
                      <CreditCard className="h-3.5 w-3.5 text-emerald-400" />
                      {card.name}
                    </div>
                    <div className="font-mono text-[11px] text-on-surface-variant mt-0.5">
                      {card.rule}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-sm font-semibold text-emerald-400">
                      ₹{card.net.toLocaleString("en-IN")}
                    </div>
                    <div className="font-mono text-[10px] text-on-surface-variant">
                      net / yr
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "radar" && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-on-surface-variant pb-1">
              <span>RECENT DEVALUATION CHANGELOG</span>
              <span className="text-amber-300">TRACKED</span>
            </div>
            {[
              {
                card: "HDFC Regalia Gold",
                change: "Rent & govt spends excluded from milestone count",
                impact: "Medium",
              },
              {
                card: "Axis Magnus",
                change: "Monthly cap introduced on EDGE reward transfers",
                impact: "High",
              },
              {
                card: "ICICI Sapphiro",
                change: "Spend-based airport lounge access threshold ₹75k/qtr",
                impact: "High",
              },
            ].map((row) => (
              <div
                key={row.card}
                className="border border-outline-variant/50 bg-surface p-3 flex items-start justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-on-surface">
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-300" />
                    {row.card}
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1">
                    {row.change}
                  </p>
                </div>
                <span className="font-mono text-[10px] border border-outline-variant px-2 py-0.5 text-on-surface-variant shrink-0">
                  {row.impact}
                </span>
              </div>
            ))}
          </div>
        )}

        {tab === "schema" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between font-mono text-[11px] text-emerald-400">
              <span>PostgreSQL + RLS · 21 Tables</span>
              <span>Vitest Verified</span>
            </div>
            <pre className="border border-outline-variant/50 bg-surface p-3 font-mono text-[11px] leading-relaxed text-on-surface-variant overflow-x-auto">
{`// src/lib/rewards.ts (deterministic)
const raw = spend * categoryRate;
const capped = Math.min(raw, rule.monthlyCap ?? Infinity);
const feeWithGst = waived ? 0 : card.annualFee * 1.18;
return { netValueInr: capped * pointValue - feeWithGst };`}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

export function ResourceVaultWidget() {
  const [tab, setTab] = useState<"health" | "schema" | "compare">("health");
  const [testTarget, setTestTarget] = useState<"public" | "ssrf">("public");

  return (
    <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/50 bg-surface-container px-4 py-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-semibold text-on-surface">
            ResourceVault Console
          </span>
        </div>
        <div className="flex items-center gap-1 font-mono text-[11px]">
          {[
            { id: "health", label: "SSRF Monitor" },
            { id: "schema", label: "16 Models" },
            { id: "compare", label: "Compare" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`px-2.5 py-1 transition-colors cursor-pointer ${
                tab === item.id
                  ? "bg-primary text-on-primary font-semibold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {tab === "health" && (
          <>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-on-surface-variant">
                ENDPOINT HEALTH PROBE
              </span>
              <div className="flex gap-1.5 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => setTestTarget("public")}
                  className={`border px-2 py-0.5 cursor-pointer ${
                    testTarget === "public"
                      ? "border-emerald-400/60 text-emerald-400 bg-emerald-400/10"
                      : "border-outline-variant text-on-surface-variant"
                  }`}
                >
                  https://nextjs.org
                </button>
                <button
                  type="button"
                  onClick={() => setTestTarget("ssrf")}
                  className={`border px-2 py-0.5 cursor-pointer ${
                    testTarget === "ssrf"
                      ? "border-amber-300/60 text-amber-300 bg-amber-300/10"
                      : "border-outline-variant text-on-surface-variant"
                  }`}
                >
                  127.0.0.1:8080
                </button>
              </div>
            </div>

            <div className="border border-outline-variant/50 bg-surface p-3.5 font-mono text-xs space-y-2">
              {testTarget === "public" ? (
                <>
                  <div className="flex items-center justify-between text-emerald-400">
                    <span>[✓] DNS &amp; IP Validation Passed</span>
                    <span>HTTP 200 · 42ms</span>
                  </div>
                  <div className="text-[11px] text-on-surface-variant">
                    Badge updated: Verified – Manually Reviewed · Duplicate Check: Clean
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between text-amber-300">
                    <span>[✕] SSRF Guard Triggered</span>
                    <span>403 BLOCKED</span>
                  </div>
                  <div className="text-[11px] text-on-surface-variant">
                    Rejected loopback/private CIDR range (127.0.0.0/8, 10.0.0.0/8, 169.254.0.0/16)
                  </div>
                </>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2 text-center font-mono">
              <div className="border border-outline-variant/50 bg-surface p-2.5">
                <div className="text-sm font-semibold text-on-surface">99.2%</div>
                <div className="text-[10px] text-on-surface-variant">Uptime</div>
              </div>
              <div className="border border-outline-variant/50 bg-surface p-2.5">
                <div className="text-sm font-semibold text-on-surface">HMAC</div>
                <div className="text-[10px] text-on-surface-variant">Sessions</div>
              </div>
              <div className="border border-outline-variant/50 bg-surface p-2.5">
                <div className="text-sm font-semibold text-emerald-400">RBAC</div>
                <div className="text-[10px] text-on-surface-variant">3 Roles</div>
              </div>
            </div>
          </>
        )}

        {tab === "schema" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between font-mono text-[11px] text-on-surface-variant">
              <span className="flex items-center gap-1.5">
                <Database className="h-3.5 w-3.5 text-emerald-400" />
                PRISMA 6 + POSTGRESQL RLS
              </span>
              <span className="text-emerald-400">16 Core Models</span>
            </div>
            {[
              { model: "resources & submissions", desc: "Approval queue, pricing tier, duplicate URL hash" },
              { model: "verification_records", desc: "Immutable moderator audit badges & check dates" },
              { model: "resource_health_checks", desc: "Automated endpoint pings, status codes, latency ms" },
              { model: "moderation_logs", desc: "Accountability trail for admin & moderator actions" },
            ].map((m) => (
              <div
                key={m.model}
                className="flex items-center justify-between gap-2 border border-outline-variant/50 bg-surface px-3 py-2"
              >
                <span className="font-mono text-xs text-on-surface">{m.model}</span>
                <span className="text-[11px] text-on-surface-variant text-right">
                  {m.desc}
                </span>
              </div>
            ))}
          </div>
        )}

        {tab === "compare" && (
          <div className="border border-outline-variant/50 bg-surface p-3 space-y-2 text-xs">
            <div className="grid grid-cols-4 font-mono text-[10px] text-on-surface-variant border-b border-outline-variant/40 pb-1.5">
              <span>CRITERIA</span>
              <span>MDN Docs</span>
              <span>FreeCodeCamp</span>
              <span>Roadmap.sh</span>
            </div>
            {[
              ["Pricing", "100% Free", "100% Free", "Free Tier"],
              ["Signup", "None", "Optional", "None"],
              ["Audit", "Verified", "Verified", "Community"],
            ].map(([k, a, b, c]) => (
              <div key={k} className="grid grid-cols-4 font-mono text-[11px] py-1">
                <span className="text-on-surface-variant">{k}</span>
                <span className="text-emerald-400">{a}</span>
                <span className="text-on-surface">{b}</span>
                <span className="text-on-surface">{c}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function BharatJobAlertWidget() {
  const [stage, setStage] = useState(0);

  const stages = [
    {
      num: "STAGE 01",
      title: "Telegram Ingest",
      desc: "python/telegram_collector.py monitors 205k+ member feeds for real-time vacancy drops.",
      log: [
        "$ python backend/telegram_collector.py",
        "[✓] Connected to @Governments_Jobs_Sarkari_Naukri",
        "[✓] Fetched 48 raw recruitment notices",
      ],
    },
    {
      num: "STAGE 02",
      title: "Noise Filter",
      desc: "Strips promotional spam, casino ads, and duplicate forwards using rule-based entity extraction.",
      log: [
        "$ python backend/filter_entities.py",
        "[✓] Dropped 19 promotional / duplicate posts",
        "[✓] Parsed org, vacancies, age limit, deadline",
      ],
    },
    {
      num: "STAGE 03",
      title: ".gov.in Verify",
      desc: "Resolves direct .gov.in, .nic.in, and .res.in advertisement PDFs and assigns trust badges.",
      log: [
        "$ python backend/verify_gazette.py",
        "[✓] Resolved upsc.gov.in/advt-09-2026.pdf (200 OK)",
        "[✓] Status: Officially Verified (Zero Clickbait)",
      ],
    },
    {
      num: "STAGE 04",
      title: "Next.js Sync",
      desc: "Writes incremental snapshots to SQLite & src/data/jobs.json for instant Next.js filtering.",
      log: [
        "$ python backend/sync_portal.py",
        "[✓] Updated bharat_jobs.db & jobs.json",
        "[✓] Live at /jobs/[id], /admit-cards, /results",
      ],
    },
  ];

  const active = stages[stage];

  return (
    <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low overflow-hidden">
      <div className="grid grid-cols-4 border-b border-outline-variant/50 bg-surface-container">
        {stages.map((s, idx) => (
          <button
            key={s.num}
            type="button"
            onClick={() => setStage(idx)}
            className={`px-2.5 py-3 text-left border-r last:border-r-0 border-outline-variant/40 transition-colors cursor-pointer ${
              stage === idx
                ? "bg-primary text-on-primary"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <div className="font-mono text-[10px] opacity-80">{s.num}</div>
            <div className="text-[11px] font-semibold truncate mt-0.5">
              {s.title}
            </div>
          </button>
        ))}
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="border border-outline-variant/50 bg-surface p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-on-surface">
              {active.title}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400 border border-emerald-400/40 bg-emerald-400/10 px-2 py-0.5">
              <CheckCircle2 className="h-3 w-3" />
              Officially Verified
            </span>
          </div>
          <p className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">
            {active.desc}
          </p>
        </div>

        <div className="border border-outline-variant/50 bg-surface p-3.5 font-mono text-[11px] space-y-1.5">
          <div className="flex items-center justify-between text-on-surface-variant pb-1 border-b border-outline-variant/40">
            <span className="flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5" />
              sync_portal.py execution
            </span>
            <span className="text-emerald-400">Python + Next.js 16</span>
          </div>
          {active.log.map((line, i) => (
            <div
              key={line}
              className={
                i === 0
                  ? "text-on-surface"
                  : i === active.log.length - 1
                  ? "text-emerald-400"
                  : "text-on-surface-variant"
              }
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DocuMindWidget() {
  const [mode, setMode] = useState<"rag" | "csv" | "anki">("rag");
  const [engine, setEngine] = useState<"local" | "cloud">("local");

  return (
    <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/50 bg-surface-container px-4 py-3">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-semibold text-on-surface">
            DocuMind Workspace
          </span>
        </div>
        <button
          type="button"
          onClick={() => setEngine((e) => (e === "local" ? "cloud" : "local"))}
          className="inline-flex items-center gap-1.5 border border-outline-variant px-2.5 py-1 font-mono text-[10px] text-on-surface cursor-pointer hover:bg-surface"
        >
          <Lock className="h-3 w-3 text-emerald-400" />
          {engine === "local" ? "Local TF-IDF (0 API Keys)" : "Gemini 2.5 Flash"}
        </button>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex gap-1.5 font-mono text-[11px]">
          {[
            { id: "rag", label: "RAG Citations" },
            { id: "csv", label: "Table → CSV" },
            { id: "anki", label: "Anki Cards" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id as typeof mode)}
              className={`border px-2.5 py-1 cursor-pointer transition-colors ${
                mode === t.id
                  ? "bg-primary text-on-primary border-primary font-semibold"
                  : "border-outline-variant text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {mode === "rag" && (
          <div className="space-y-2.5">
            <div className="border border-outline-variant/50 bg-surface p-3 text-xs">
              <div className="font-mono text-[10px] text-on-surface-variant">
                QUERY · research_paper.pdf (24 pages)
              </div>
              <div className="text-on-surface font-medium mt-1">
                &ldquo;What chunking strategy minimizes boundary context loss?&rdquo;
              </div>
            </div>
            <div className="border border-emerald-400/30 bg-surface p-3 text-xs space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[10px] text-emerald-400">
                <span>
                  {engine === "local"
                    ? "TF-IDF + BM25 Cosine Ranker"
                    : "Gemini 2.5 Flash Grounded"}
                </span>
                <span>Page 7 · 0.91 match</span>
              </div>
              <p className="text-on-surface-variant leading-relaxed">
                Sliding-window chunking with 120-token overlap preserves cross-paragraph
                citations while tagging each chunk with its exact PyMuPDF page index.
              </p>
            </div>
          </div>
        )}

        {mode === "csv" && (
          <div className="border border-outline-variant/50 bg-surface p-3 font-mono text-[11px] space-y-2">
            <div className="flex items-center justify-between text-emerald-400">
              <span className="flex items-center gap-1.5">
                <FileSpreadsheet className="h-3.5 w-3.5" />
                extracted_metrics.csv
              </span>
              <span>Ready</span>
            </div>
            <pre className="text-on-surface-variant overflow-x-auto">
{`Metric,Baseline,DocuMind,Page
Retrieval Latency,420ms,38ms,p.11
Citation Accuracy,78%,96%,p.14`}
            </pre>
          </div>
        )}

        {mode === "anki" && (
          <div className="border border-outline-variant/50 bg-surface p-3 text-xs space-y-2">
            <div className="font-mono text-[10px] text-emerald-400">
              STUDY_DECK.CSV · 12 FLASHCARDS GENERATED
            </div>
            <div className="border-t border-outline-variant/40 pt-2">
              <span className="font-semibold text-on-surface">Q:</span>{" "}
              <span className="text-on-surface-variant">
                Why pair BM25 with vector similarity in hybrid RAG?
              </span>
            </div>
            <div>
              <span className="font-semibold text-emerald-400">A:</span>{" "}
              <span className="text-on-surface-variant">
                BM25 captures exact acronyms and numbers while embeddings capture semantic intent.
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ScholarFinderWidget() {
  const [domicile, setDomicile] = useState<"all" | "mp" | "cs">("all");

  const grants =
    domicile === "all"
      ? [
          { name: "PM-USP Central Sector Scheme", amount: "₹20,000/yr", score: "96%" },
          { name: "Reliance Foundation UG Grant", amount: "₹2,00,000", score: "92%" },
        ]
      : domicile === "mp"
      ? [
          { name: "MP Medhavi Vidyarthi Yojana", amount: "100% Tuition", score: "98%" },
          { name: "Post-Matric State DBT", amount: "₹38,500/yr", score: "91%" },
        ]
      : [
          { name: "HDFC Badhte Kadam STEM", amount: "₹1,00,000", score: "94%" },
          { name: "AICTE Pragati / Saksham", amount: "₹50,000/yr", score: "89%" },
        ];

  return (
    <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low overflow-hidden">
      <div className="flex items-center justify-between border-b border-outline-variant/50 bg-surface-container px-4 py-3">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-semibold text-on-surface">
            ScholarFinder Match Engine (INR ₹)
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400">
          22 Pytest Passed
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
          {[
            { id: "all", label: "Central NSP / CSR" },
            { id: "mp", label: "Madhya Pradesh DBT" },
            { id: "cs", label: "B.Tech STEM" },
          ].map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setDomicile(filter.id as typeof domicile)}
              className={`border px-2.5 py-1 cursor-pointer ${
                domicile === filter.id
                  ? "bg-primary text-on-primary border-primary font-semibold"
                  : "border-outline-variant text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {grants.map((g) => (
            <div
              key={g.name}
              className="flex items-center justify-between border border-outline-variant/50 bg-surface p-3"
            >
              <div>
                <div className="text-xs font-semibold text-on-surface">
                  {g.name}
                </div>
                <div className="font-mono text-[11px] text-on-surface-variant mt-0.5">
                  Award: <span className="text-on-surface">{g.amount}</span>
                </div>
              </div>
              <div className="text-right font-mono">
                <div className="text-sm font-semibold text-emerald-400">
                  {g.score}
                </div>
                <div className="text-[10px] text-on-surface-variant">Match</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TechCalendarWidget() {
  const [region, setRegion] = useState<"in" | "intl" | "online">("in");

  const events = {
    in: [
      { title: "Bengaluru Tech Summit", date: "Nov 2027 · Bengaluru", tag: "Expo" },
      { title: "ETHIndia / Devfolio Hackathon", date: "Dec 2027 · Bengaluru", tag: "Hackathon" },
      { title: "PyCon India 2027", date: "Sep 2027 · Hyderabad", tag: "Conference" },
    ],
    intl: [
      { title: "Google I/O 2027", date: "May 2027 · Mountain View", tag: "TBA" },
      { title: "AWS re:Invent 2027", date: "Nov 2027 · Las Vegas", tag: "Cloud" },
      { title: "KubeCon + CloudNativeCon", date: "Oct 2027 · Europe", tag: "Conference" },
    ],
    online: [
      { title: "Devpost Global AI Sprint", date: "Mar 2027 · Remote", tag: "Auto Sync" },
      { title: "Unstop Engineering Challenge", date: "Apr 2027 · Online", tag: "Hackathon" },
      { title: "GitHub Universe Stream", date: "Oct 2027 · Virtual", tag: "Keynote" },
    ],
  }[region];

  return (
    <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/50 bg-surface-container px-4 py-3">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-semibold text-on-surface">
            Tech Calendar 2027
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
          <Activity className="h-3 w-3" />
          Daily 06:07 IST Sync
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex gap-1.5 font-mono text-[11px]">
          {[
            { id: "in", label: "India" },
            { id: "intl", label: "International" },
            { id: "online", label: "Online" },
          ].map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRegion(r.id as typeof region)}
              className={`border px-2.5 py-1 cursor-pointer ${
                region === r.id
                  ? "bg-primary text-on-primary border-primary font-semibold"
                  : "border-outline-variant text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {events.map((ev) => (
            <div
              key={ev.title}
              className="flex items-center justify-between border border-outline-variant/50 bg-surface px-3 py-2.5"
            >
              <div>
                <div className="text-xs font-semibold text-on-surface">
                  {ev.title}
                </div>
                <div className="font-mono text-[11px] text-on-surface-variant">
                  {ev.date}
                </div>
              </div>
              <span className="font-mono text-[10px] border border-outline-variant px-2 py-0.5 text-on-surface-variant">
                {ev.tag}
              </span>
            </div>
          ))}
        </div>

        <div className="font-mono text-[10px] text-on-surface-variant flex items-center justify-between pt-1">
          <span>Shortcuts: ← → month · / search</span>
          <span className="text-emerald-400">Export .ics ready</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectWidget({ slug }: { slug: string }) {
  switch (slug) {
    case "gitdevhunt":
      return <GitDevHuntWidget />;
    case "webhistory":
      return <WebHistoryWidget />;
    case "cardscope-india":
      return <CardScopeWidget />;
    case "resourcevault":
      return <ResourceVaultWidget />;
    case "bharat-job-alert":
      return <BharatJobAlertWidget />;
    case "documind":
      return <DocuMindWidget />;
    case "scholarfinder":
      return <ScholarFinderWidget />;
    case "tech-calendar":
      return <TechCalendarWidget />;
    default:
      return null;
  }
}
