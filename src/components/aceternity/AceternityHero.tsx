"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  Command,
  Download,
  Github,
  Layers,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Meteors, Spotlight } from "@/components/aceternity/Spotlight";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

const CYCLING_ROLES = [
  "Full-Stack Systems Architect",
  "AI & RAG Pipeline Engineer",
  "Open-Source Product Builder",
  "Next.js · TypeScript · Python",
];

function MagneticWrap({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 });
  const sy = useSpring(y, { stiffness: 260, damping: 18 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left - rect.width / 2) * 0.2);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.2);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AceternityHero({
  onOpenCommand,
}: {
  onOpenCommand?: () => void;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const [roleIdx, setRoleIdx] = useState(0);
  const [istTime, setIstTime] = useState("14:00 IST");
  const { scrollTo } = useSmoothScroll();

  // 3D Card tilt motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 22,
  });

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % CYCLING_ROLES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        clearProps: "transform",
      }).from(
        ".hero-card-enter",
        {
          scale: 0.94,
          y: 28,
          opacity: 0,
          duration: 0.85,
          clearProps: "transform",
        },
        "-=0.45"
      );
    },
    { scope: heroRef }
  );

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-surface border-b border-outline-variant/40 pt-10 pb-20 sm:py-24"
    >
      {/* Aceternity Spotlight Beams + Architectural Grid + Meteors */}
      <Spotlight
        className="-top-40 left-0 md:left-40 md:-top-24"
        fill="rgba(56, 189, 248, 0.24)"
      />
      <Spotlight
        className="-top-20 left-1/2 md:left-[55%]"
        fill="rgba(52, 211, 153, 0.16)"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 architectural-grid opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />
      <Meteors />

      {/* Subtle Aurora Gradient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/3 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-emerald-500/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Kinetic Headline, Cycling Role & Magnetic CTAs */}
          <div className="lg:col-span-7 space-y-7 text-left">
            <div className="hero-stagger flex flex-wrap items-center gap-3">
              <Badge variant="emerald" className="py-1 px-3">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for SWE &amp; Internships
              </Badge>
              <Badge variant="outline" className="py-1 px-3">
                <MapPin className="h-3 w-3 text-cyan-400" />
                {PROFILE.location} · {istTime}
              </Badge>
            </div>

            <div className="hero-stagger space-y-3">
              <p className="text-label-caps text-cyan-500 dark:text-cyan-400">
                {PROFILE.roleEyebrow}
              </p>
              <h1 className="text-display-lg text-on-surface">
                Engineering{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-indigo-400 bg-clip-text text-transparent">
                  Next-Gen
                </span>{" "}
                Web &amp; AI Systems.
              </h1>
            </div>

            {/* Aceternity Flip-Words Role Ticker */}
            <div className="hero-stagger flex items-center gap-3 h-9 overflow-hidden">
              <span className="font-mono text-xs text-on-surface-variant shrink-0">
                ~/role:
              </span>
              <div className="relative h-8 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={CYCLING_ROLES[roleIdx]}
                    initial={{ y: 16, opacity: 0, filter: "blur(4px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -16, opacity: 0, filter: "blur(4px)" }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="font-mono text-sm sm:text-base font-semibold text-on-surface"
                  >
                    {CYCLING_ROLES[roleIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <p className="hero-stagger text-body-intro text-on-surface-variant max-w-xl leading-relaxed">
              I&apos;m <strong className="text-on-surface font-semibold">{PROFILE.name}</strong> —{" "}
              {PROFILE.intro}
            </p>

            {/* Magnetic Action Row */}
            <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-2">
              <MagneticWrap>
                <Button asChild size="lg" className="rounded-xl font-mono text-xs tracking-wider uppercase">
                  <Link href="/projects">
                    Explore 18+ Projects
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </MagneticWrap>

              <MagneticWrap>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-xl font-mono text-xs tracking-wider uppercase"
                  onClick={() => scrollTo("#visual-gallery")}
                >
                  <Layers className="h-4 w-4 text-cyan-400" />
                  Visual Gallery
                </Button>
              </MagneticWrap>

              <Button asChild variant="outline" size="lg" className="rounded-xl font-mono text-xs tracking-wider uppercase">
                <Link href="/resume">
                  <Download className="h-4 w-4" />
                  Resume
                </Link>
              </Button>

              {onOpenCommand && (
                <button
                  type="button"
                  onClick={onOpenCommand}
                  className="inline-flex items-center gap-2 rounded-xl border border-outline-variant/70 bg-surface-container-low/80 px-3.5 py-2.5 font-mono text-xs text-on-surface-variant hover:text-on-surface hover:border-cyan-400/50 transition-colors cursor-pointer"
                >
                  <Command className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Quick Jump</span>
                  <kbd className="rounded bg-surface-container px-1.5 py-0.5 text-[10px] border border-outline-variant/60">
                    ⌘K
                  </kbd>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: 3D Tilt Cyber-Studio Portrait & Telemetry Card */}
          <div className="lg:col-span-5 hero-card-enter" style={{ perspective: 1100 }}>
            <motion.div
              onMouseMove={handleCardMove}
              onMouseLeave={() => {
                mouseX.set(0);
                mouseY.set(0);
              }}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative rounded-3xl p-[1.5px] overflow-hidden shadow-2xl"
            >
              {/* Animated Conic Border Beam */}
              <div
                aria-hidden="true"
                className="animate-beam-spin absolute -inset-[80%] bg-[conic-gradient(from_0deg,transparent_0_290deg,#38bdf8_325deg,#34d399_345deg,transparent_360deg)]"
              />

              <div className="relative rounded-[22px] bg-surface-container-lowest/95 backdrop-blur-xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-cyan-400" />
                    <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
                      STUDIO TELEMETRY
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-emerald-400">
                    ● LIVE v2.0
                  </span>
                </div>

                {/* Bespoke Studio Portrait / Visual */}
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-outline-variant/60 bg-[#090a0f]">
                  <Image
                    src="/images/hero-avatar.svg"
                    alt="Saurabh Rajpoot — Cyber-Editorial Developer Visual"
                    fill
                    priority
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-3 bottom-3 rounded-xl glass-panel px-3.5 py-2.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-display text-sm font-semibold text-white">
                        {PROFILE.name}
                      </div>
                      <div className="font-mono text-[10px] text-cyan-300">
                        @{PROFILE.handle} · VIT Bhopal
                      </div>
                    </div>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open Saurabh GitHub"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Quick interactive jump strips */}
                <div className="grid grid-cols-3 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollTo("#interactive-terminal")}
                    className="rounded-xl border border-outline-variant/60 bg-surface-container-low p-2.5 text-left hover:border-cyan-400/50 transition-colors cursor-pointer"
                  >
                    <Terminal className="h-3.5 w-3.5 text-cyan-400 mb-1" />
                    <div className="font-mono text-[10px] text-on-surface font-semibold">
                      CLI Lab
                    </div>
                  </button>
                  <Link
                    href="/gallery"
                    className="rounded-xl border border-outline-variant/60 bg-surface-container-low p-2.5 text-left hover:border-emerald-400/50 transition-colors"
                  >
                    <Layers className="h-3.5 w-3.5 text-emerald-400 mb-1" />
                    <div className="font-mono text-[10px] text-on-surface font-semibold">
                      8 Visuals
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => scrollTo("#featured-projects")}
                    className="rounded-xl border border-outline-variant/60 bg-surface-container-low p-2.5 text-left hover:border-indigo-400/50 transition-colors cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-indigo-400 mb-1" />
                    <div className="font-mono text-[10px] text-on-surface font-semibold">
                      Live Demos
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
