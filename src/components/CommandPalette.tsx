"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Images,
  Mail,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useProjects } from "@/components/ProjectsProvider";
import { useTheme } from "@/components/ThemeProvider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const ROUTE_ITEMS = [
  { label: "Home", href: "/", hint: "Overview & Hero", icon: Compass },
  { label: "All Projects", href: "/projects", hint: "Live GitHub Sync", icon: Code2 },
  { label: "Visual Gallery", href: "/gallery", hint: "Bento Art & Lightbox", icon: Images },
  { label: "About", href: "/about", hint: "VIT Bhopal · Focus", icon: FileText },
  { label: "Experience", href: "/experience", hint: "Engineering Timeline", icon: FolderGit2 },
  { label: "Open Source", href: "/open-source", hint: "GitHub Index & Clones", icon: Github },
  { label: "Writing", href: "/writing", hint: "Architecture Notes", icon: FileText },
  { label: "Resume", href: "/resume", hint: "Printable Web CV", icon: FileText },
  { label: "Contact", href: "/contact", hint: "Get in Touch", icon: Mail },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { projects } = useProjects();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  const q = query.trim().toLowerCase();

  const filteredRoutes = useMemo(
    () =>
      ROUTE_ITEMS.filter(
        (r) =>
          !q ||
          r.label.toLowerCase().includes(q) ||
          r.hint.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredProjects = useMemo(
    () =>
      projects.filter(
        (p) =>
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.eyebrow.toLowerCase().includes(q) ||
          p.stack.some((s) => s.toLowerCase().includes(q))
      ).slice(0, 6),
    [projects, q]
  );

  const navigate = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard restricted
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-xl p-0 overflow-hidden bg-surface-container-lowest/95 backdrop-blur-2xl border-outline-variant/80"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Command Palette</DialogTitle>
        </DialogHeader>

        <div className="flex items-center gap-3 border-b border-outline-variant/50 px-4 py-3.5">
          <Search className="h-4 w-4 text-cyan-400 shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, projects, stack, or actions..."
            className="flex-1 bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant outline-none"
          />
          <kbd className="rounded border border-outline-variant/70 bg-surface-container px-2 py-0.5 font-mono text-[10px] text-on-surface-variant">
            ESC
          </kbd>
        </div>

        <div
          data-lenis-prevent
          className="max-h-[60vh] overflow-y-auto p-3 space-y-4"
        >
          {/* Quick Actions */}
          <div className="space-y-1">
            <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">
              Quick Actions
            </div>
            <button
              type="button"
              onClick={() => {
                toggleTheme();
                setOpen(false);
              }}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                {theme === "dark" ? (
                  <Sun className="h-4 w-4 text-amber-300" />
                ) : (
                  <Moon className="h-4 w-4 text-indigo-500" />
                )}
                Switch to {theme === "dark" ? "Light" : "Dark"} Theme
              </span>
              <span className="font-mono text-[11px] text-on-surface-variant">
                Theme
              </span>
            </button>
            <button
              type="button"
              onClick={copyEmail}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4 text-cyan-400" />
                )}
                {copied ? "Copied email!" : `Copy ${PROFILE.email}`}
              </span>
              <span className="font-mono text-[11px] text-on-surface-variant">
                Clipboard
              </span>
            </button>
          </div>

          {/* Navigation */}
          {filteredRoutes.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">
                Pages
              </div>
              {filteredRoutes.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => navigate(item.href)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-on-surface-variant" />
                      {item.label}
                    </span>
                    <span className="font-mono text-[11px] text-on-surface-variant">
                      {item.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Projects */}
          {filteredProjects.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">
                Projects
              </div>
              {filteredProjects.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => navigate(`/projects/${p.slug}`)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <ArrowUpRight className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span className="truncate">{p.name}</span>
                  </span>
                  <span className="font-mono text-[11px] text-on-surface-variant shrink-0 ml-2">
                    {p.language}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
