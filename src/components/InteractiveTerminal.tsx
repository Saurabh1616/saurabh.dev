"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Terminal as TerminalIcon, Sparkles } from "lucide-react";
import { PROFILE, TECH_STACK } from "@/data/portfolio";
import { useProjects } from "@/components/ProjectsProvider";
import { useTheme } from "@/components/ThemeProvider";
import { PointerSpotlightCard } from "@/components/aceternity/Spotlight";

interface TerminalEntry {
  id: number;
  command: string;
  lines: string[];
  tone?: "normal" | "accent" | "error";
}

function buildNeofetchLines(repoCount: number): string[] {
  return [
    `dev@saurabh.dev :: ${PROFILE.name}`,
    `education       :: ${PROFILE.degree} (${PROFILE.university})`,
    `location        :: ${PROFILE.location}`,
    `repositories    :: ${repoCount} public projects synced from GitHub`,
    `stack           :: Next.js 16 · TypeScript · Python · Supabase · GSAP + Lenis`,
  ];
}

const QUICK_COMMANDS = [
  "help",
  "projects",
  "skills",
  "socials",
  "theme",
  "gallery",
  "clear",
];

export function InteractiveTerminal() {
  const { projects } = useProjects();
  const [entries, setEntries] = useState<TerminalEntry[]>(() => [
    {
      id: 1,
      command: "neofetch",
      tone: "accent",
      lines: buildNeofetchLines(projects.length),
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setEntries([]);
      setInput("");
      return;
    }

    let lines: string[] = [];
    let tone: TerminalEntry["tone"] = "normal";

    if (cmd === "help") {
      tone = "accent";
      lines = [
        "Available commands:",
        "  whoami     -> developer profile & availability",
        "  projects   -> list flagship builds & live URLs",
        "  skills     -> core languages, frameworks & tools",
        "  socials    -> GitHub, LinkedIn, Email links",
        "  neofetch   -> system summary",
        "  theme      -> toggle dark/light theme",
        "  gallery    -> navigate to /gallery",
        "  clear      -> clear terminal buffer",
      ];
    } else if (cmd === "whoami") {
      lines = [
        `${PROFILE.name} (@${PROFILE.handle})`,
        `${PROFILE.degree} @ ${PROFILE.university}`,
        `Status: ${PROFILE.availability}`,
      ];
    } else if (cmd === "projects") {
      tone = "accent";
      lines = projects.slice(0, 10).map(
        (p, i) =>
          `${String(i + 1).padStart(2, "0")}. ${p.name.padEnd(32, " ")} [${p.language}] ${p.liveUrl ?? p.githubUrl}`
      );
    } else if (cmd === "skills") {
      lines = [TECH_STACK.join(" · ")];
    } else if (cmd === "socials") {
      lines = [
        `GitHub   : ${PROFILE.github}`,
        `LinkedIn : ${PROFILE.linkedin}`,
        `Email    : ${PROFILE.email}`,
      ];
    } else if (cmd === "neofetch") {
      tone = "accent";
      lines = buildNeofetchLines(projects.length);
    } else if (cmd === "theme") {
      toggleTheme();
      lines = [
        `Switched theme from ${theme} -> ${theme === "dark" ? "light" : "dark"}.`,
      ];
    } else if (cmd === "gallery") {
      lines = ["Navigating to /gallery..."];
      router.push("/gallery");
    } else {
      tone = "error";
      lines = [
        `zsh: command not found: ${raw.trim()} — type "help" to list commands.`,
      ];
    }

    setEntries((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), command: raw.trim(), lines, tone },
    ]);
    setInput("");

    window.setTimeout(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, 30);
  };

  return (
    <section
      id="interactive-terminal"
      className="bg-surface-container-low/50 border-b border-outline-variant/40 py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-400" />
            <span className="text-label-caps text-emerald-500 dark:text-emerald-400">
              INTERACTIVE WORKBENCH
            </span>
          </div>
          <h2 className="text-headline-xl text-on-surface">
            Query the Portfolio via Terminal
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            Prefer the keyboard? Inspect Saurabh&apos;s stack, jump to the
            visual gallery, toggle themes, or list live deployments right inside
            this interactive shell — or press{" "}
            <kbd className="rounded border border-outline-variant bg-surface px-1.5 py-0.5 font-mono text-xs text-on-surface">
              ⌘K
            </kbd>{" "}
            anywhere.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="rounded-lg border border-outline-variant/70 bg-surface px-3 py-1.5 font-mono text-xs text-on-surface-variant hover:border-cyan-400/50 hover:text-on-surface transition-colors cursor-pointer"
              >
                $ {cmd}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <PointerSpotlightCard className="bg-[#0b0e16] text-slate-200 border-slate-800/90 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 bg-[#111623] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-xs text-slate-400 flex items-center gap-1.5">
                  <TerminalIcon className="h-3.5 w-3.5 text-cyan-400" />
                  saurabh@vit-bhopal:~
                </span>
              </div>
              <span className="font-mono text-[10px] text-emerald-400">
                zsh · interactive
              </span>
            </div>

            <div
              ref={scrollRef}
              data-lenis-prevent
              className="h-72 overflow-y-auto p-4 sm:p-5 font-mono text-xs space-y-4"
            >
              {entries.map((entry) => (
                <div key={entry.id} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <span className="text-emerald-400">➜</span>
                    <span>~</span>
                    <span className="text-slate-100">{entry.command}</span>
                  </div>
                  <div
                    className={`pl-4 space-y-1 whitespace-pre-wrap leading-relaxed ${
                      entry.tone === "error"
                        ? "text-rose-400"
                        : entry.tone === "accent"
                          ? "text-cyan-200"
                          : "text-slate-300"
                    }`}
                  >
                    {entry.lines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2 border-t border-slate-800 bg-[#0e121c] px-4 py-3 font-mono text-xs"
            >
              <span className="text-emerald-400">➜</span>
              <span className="text-cyan-400">~</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Type "help", "projects", "gallery"...'
                aria-label="Interactive terminal command input"
                className="flex-1 bg-transparent text-slate-100 placeholder:text-slate-500 outline-none"
              />
              <button
                type="submit"
                className="rounded-md bg-cyan-500/15 border border-cyan-400/40 px-2.5 py-1 text-[11px] text-cyan-300 hover:bg-cyan-500/25 cursor-pointer"
              >
                Run
              </button>
            </form>
          </PointerSpotlightCard>
        </div>
      </div>
    </section>
  );
}
