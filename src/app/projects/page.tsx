"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, GitFork, Github, RefreshCw, Star } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { useProjects } from "@/components/ProjectsProvider";
import { formatRelativeDate } from "@/lib/github";
import { PointerSpotlightCard } from "@/components/aceternity/Spotlight";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const CATEGORIES: Array<"All" | ProjectItem["category"]> = [
  "All",
  "Full-Stack",
  "AI & ML",
  "Python & Automation",
  "Java & CLI",
  "Frontend & Tools",
];

export default function ProjectsPage() {
  const [selected, setSelected] = useState<"All" | ProjectItem["category"]>("All");
  const { projects, source, isRefreshing, refreshFromGitHub } = useProjects();

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((p) => p.category === selected);

  return (
    <div className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4 border-b border-outline-variant/40 pb-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-label-caps text-cyan-500 dark:text-cyan-400">
              WORK INDEX · LIVE GITHUB SYNC
            </p>
            <button
              type="button"
              onClick={() => void refreshFromGitHub()}
              disabled={isRefreshing}
              className="inline-flex items-center gap-2 rounded-lg border border-outline-variant/70 bg-surface-container-low px-3 py-1.5 font-mono text-[11px] text-on-surface-variant hover:text-on-surface hover:border-cyan-400/50 transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-cyan-400" : ""}`} />
              <span>
                {isRefreshing
                  ? "Syncing GitHub..."
                  : source === "github"
                    ? "Synced · Refresh"
                    : "Fallback · Retry Sync"}
              </span>
            </button>
          </div>
          <h1 className="text-headline-xl text-on-surface">
            All Projects ({projects.length})
          </h1>
          <p className="text-base text-on-surface-variant max-w-2xl">
            Auto-synced with my public GitHub repositories — combining rich
            engineering case studies with live stars, forks, deployment links,
            and newly pushed repos automatically.
          </p>

          <div className="flex flex-wrap gap-1.5 pt-3 rounded-2xl border border-outline-variant/60 bg-surface-container-low p-1.5 w-fit">
            {CATEGORIES.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className={`relative px-3.5 py-1.5 rounded-xl font-mono text-xs transition-colors cursor-pointer ${
                    active
                      ? "text-on-primary font-semibold"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-category-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-primary z-0"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
              >
                <PointerSpotlightCard className="p-6 h-full flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="glow">{project.eyebrow}</Badge>
                      <div className="flex items-center gap-2.5 font-mono text-[11px] text-on-surface-variant">
                        {project.source === "github" && (
                          <span className="rounded border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] text-emerald-400">
                            Auto-synced
                          </span>
                        )}
                        {project.stars ? (
                          <span className="inline-flex items-center gap-1 text-amber-300">
                            <Star className="h-3 w-3" />
                            {project.stars}
                          </span>
                        ) : null}
                        {project.forks ? (
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="h-3 w-3" />
                            {project.forks}
                          </span>
                        ) : null}
                      </div>
                    </div>
                    <h2 className="text-xl font-display font-semibold text-on-surface">
                      {project.name}
                    </h2>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {project.shortDesc}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-outline-variant/60 bg-surface px-2 py-0.5 font-mono text-[11px] text-on-surface-variant"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {formatRelativeDate(project.pushedAt) && (
                      <p className="font-mono text-[10px] text-on-surface-variant/80 pt-1">
                        {formatRelativeDate(project.pushedAt)}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant/40">
                    <div className="flex items-center gap-2.5">
                      <Button asChild variant="outline" size="sm" className="font-mono text-xs uppercase tracking-wider">
                        <Link href={`/projects/${project.slug}`}>
                          Case Study
                        </Link>
                      </Button>
                      {project.liveUrl && (
                        <Button asChild size="sm" className="font-mono text-xs uppercase tracking-wider">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Live <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </Button>
                      )}
                    </div>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-on-surface-variant hover:text-on-surface"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                  </div>
                </PointerSpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
