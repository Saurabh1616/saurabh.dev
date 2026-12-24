"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Github,
  Layers,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  FOCUS_AREAS,
  PROFILE,
  TECH_STACK,
  hasProjectWidget,
  type ProjectItem,
} from "@/data/portfolio";
import { useProjects } from "@/components/ProjectsProvider";
import { formatRelativeDate } from "@/lib/github";
import { ProjectWidget } from "@/components/ProjectShowcaseWidgets";
import { PointerSpotlightCard } from "@/components/aceternity/Spotlight";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function FocusIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "layers":
      return <Layers className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />;
    case "sparkles":
      return <Sparkles className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />;
    case "cpu":
      return <Cpu className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />;
    default:
      return <Terminal className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />;
  }
}

function ProjectTelemetryCard({ project }: { project: ProjectItem }) {
  const updated = formatRelativeDate(project.pushedAt);
  return (
    <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/50 bg-surface-container px-4 py-3">
        <span className="font-mono text-xs font-semibold text-on-surface">
          {project.name}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {updated ?? "Live on GitHub"}
        </span>
      </div>
      <div className="p-5 space-y-4">
        {project.metrics && (
          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="border border-outline-variant/50 bg-surface p-3"
              >
                <div className="font-display text-lg font-semibold text-on-surface">
                  {m.value}
                </div>
                <div className="font-mono text-[10px] text-on-surface-variant mt-0.5">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}
        {project.architecture && (
          <div className="space-y-2">
            {project.architecture.slice(0, 2).map((note) => (
              <div
                key={note}
                className="border border-outline-variant/40 bg-surface/80 px-3 py-2 text-xs text-on-surface-variant leading-relaxed"
              >
                {note}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function KineticHomeShowcase() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { projects, metrics } = useProjects();
  const featuredProjects = projects.filter((p) => p.featured);
  const moreProjects = projects.filter((p) => !p.featured);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".gsap-metric-card", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".gsap-metrics-strip",
          start: "top 85%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".gsap-project-row").forEach((row) => {
        gsap.from(row, {
          y: 36,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: row,
            start: "top 84%",
            once: true,
          },
        });
      });

      gsap.from(".gsap-repo-card", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".gsap-repo-grid",
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      {/* Key Metrics Strip */}
      <section className="gsap-metrics-strip bg-surface py-14 border-b border-outline-variant/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {metrics.map((metric) => (
              <PointerSpotlightCard
                key={metric.label}
                className="gsap-metric-card p-5 sm:p-6"
              >
                <div className="font-display text-3xl sm:text-4xl font-semibold tracking-tight bg-gradient-to-br from-on-surface to-on-surface-variant bg-clip-text text-transparent">
                  {metric.value}
                </div>
                <p className="mt-2 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {metric.label}
                </p>
              </PointerSpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section
        id="featured-projects"
        className="bg-surface py-20 sm:py-24 border-b border-outline-variant/40"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 border-b border-outline-variant/40">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-emerald-400" />
                <p className="text-label-caps text-emerald-500 dark:text-emerald-400">
                  SELECTED WORK · LIVE LABS
                </p>
              </div>
              <h2 className="text-headline-xl text-on-surface">
                Featured Systems &amp; Interactive Widgets
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant max-w-xl">
                Interactive live previews of flagship repositories — test each
                system&apos;s mechanics directly in the browser.
              </p>
            </div>

            <Button asChild variant="outline" className="rounded-xl font-mono text-xs uppercase tracking-wider w-fit">
              <Link href="/projects">
                All {projects.length} Projects
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>

          <div className="divide-y divide-outline-variant/40">
            {featuredProjects.map((project, index) => {
              const widgetFirst = index % 2 === 0;
              return (
                <article
                  key={project.slug}
                  className="gsap-project-row py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
                >
                  <div
                    className={`lg:col-span-6 ${
                      widgetFirst ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <PointerSpotlightCard className="p-1.5 sm:p-2 shadow-xl">
                      {hasProjectWidget(project.slug) ? (
                        <ProjectWidget slug={project.slug} />
                      ) : (
                        <ProjectTelemetryCard project={project} />
                      )}
                    </PointerSpotlightCard>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      widgetFirst ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="glow">{project.eyebrow}</Badge>
                      <Badge variant="outline">{project.category}</Badge>
                    </div>

                    <h3 className="text-headline-lg text-on-surface">
                      {project.name}
                    </h3>

                    <p className="text-base text-on-surface-variant leading-relaxed">
                      {project.shortDesc}
                    </p>

                    <ul className="space-y-2.5 border-l-2 border-cyan-400/40 pl-4 text-sm text-on-surface-variant">
                      {project.highlights.map((item) => (
                        <li key={item} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-outline-variant/60 bg-surface-container-low px-2.5 py-1 font-mono text-[11px] text-on-surface-variant"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Button asChild variant="outline" className="rounded-xl font-mono text-xs uppercase tracking-wider">
                        <Link href={`/projects/${project.slug}`}>
                          Case Study
                        </Link>
                      </Button>

                      {project.liveUrl && (
                        <Button asChild className="rounded-xl font-mono text-xs uppercase tracking-wider">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Live Demo
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </Button>
                      )}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.name} GitHub repository`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-outline-variant/80 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Complete GitHub Catalog Strip */}
          <div className="mt-10 pt-14 border-t border-outline-variant/40">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
              <div>
                <p className="text-label-caps text-on-surface-variant">
                  MORE FROM GITHUB
                </p>
                <h3 className="text-xl sm:text-2xl font-display font-semibold text-on-surface mt-1">
                  Additional Repositories &amp; Tools ({moreProjects.length})
                </h3>
              </div>
              <Link
                href="/open-source"
                className="font-mono text-xs text-cyan-500 dark:text-cyan-400 hover:underline"
              >
                Open Source Index →
              </Link>
            </div>

            <div className="gsap-repo-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {moreProjects.map((repo) => (
                <PointerSpotlightCard
                  key={repo.slug}
                  className="gsap-repo-card p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                        {repo.language}
                      </span>
                      {repo.stars ? (
                        <span className="font-mono text-[10px] text-amber-300">
                          ★ {repo.stars}
                        </span>
                      ) : null}
                    </div>
                    <h4 className="font-display text-base font-semibold text-on-surface">
                      {repo.name}
                    </h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-3">
                      {repo.shortDesc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-outline-variant/40 text-xs">
                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-on-surface-variant hover:text-on-surface"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Source
                    </a>
                    {repo.liveUrl ? (
                      <a
                        href={repo.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-emerald-400 hover:underline"
                      >
                        Live <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : (
                      <Link
                        href={`/projects/${repo.slug}`}
                        className="font-mono text-on-surface-variant hover:text-on-surface"
                      >
                        Details →
                      </Link>
                    )}
                  </div>
                </PointerSpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Stack & Focus Areas */}
      <section className="bg-surface-container-low/60 border-b border-outline-variant/40 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-label-caps text-cyan-500 dark:text-cyan-400">
              TECHNICAL STACK
            </p>
            <h2 className="text-headline-lg text-on-surface">
              Languages, Frameworks &amp; Tools
            </h2>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {TECH_STACK.map((item) => (
                <motion.span
                  key={item}
                  whileHover={{ y: -2, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 360, damping: 20 }}
                  className="rounded-xl border border-outline-variant/70 bg-surface px-3.5 py-2 font-mono text-xs text-on-surface shadow-sm"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-label-caps text-emerald-500 dark:text-emerald-400">
              FOCUS AREAS
            </p>
            <h2 className="text-headline-lg text-on-surface">
              What I Engineer
            </h2>
            <div className="space-y-3.5 pt-2">
              {FOCUS_AREAS.map((area) => (
                <PointerSpotlightCard
                  key={area.title}
                  className="p-4 flex items-start gap-3.5"
                >
                  <FocusIcon icon={area.icon} />
                  <div>
                    <h3 className="text-sm font-semibold text-on-surface">
                      {area.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant mt-1 leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </PointerSpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative overflow-hidden bg-surface py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto h-64 w-2/3 rounded-full bg-gradient-to-r from-cyan-500/15 via-emerald-500/15 to-indigo-500/15 blur-[110px]"
        />
        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Badge variant="glow" className="mx-auto">
            OPEN FOR COLLABORATION
          </Badge>
          <h2 className="text-headline-xl text-on-surface">
            Let&apos;s Build Something Extraordinary.
          </h2>
          <p className="text-base text-on-surface-variant max-w-xl mx-auto">
            Next.js · TypeScript · Python · PostgreSQL · AI/ML. Available for
            internships, freelance builds, and software engineering roles.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button asChild size="lg" className="rounded-xl font-mono text-xs uppercase tracking-wider">
              <a href={`mailto:${PROFILE.email}`}>Email Me</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-xl font-mono text-xs uppercase tracking-wider">
              <Link href="/resume">View Resume</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-xl font-mono text-xs uppercase tracking-wider">
              <Link href="/contact">Contact Form</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
