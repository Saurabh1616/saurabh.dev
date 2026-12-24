"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Github,
  Layers,
  Play,
  Sparkles,
} from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/gallery";
import { ProjectWidget } from "@/components/ProjectShowcaseWidgets";
import { PointerSpotlightCard } from "@/components/aceternity/Spotlight";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const CATEGORIES: Array<"All" | GalleryItem["category"]> = [
  "All",
  "Web Platforms",
  "AI & Data",
  "Visual Identity",
];

export function VisualGallery({ limit }: { limit?: number }) {
  const [category, setCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [modalMode, setModalMode] = useState<"artwork" | "widget">("artwork");

  const filtered =
    category === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  const visibleItems = limit ? filtered.slice(0, limit) : filtered;
  const activeItem = activeIndex !== null ? visibleItems[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((idx) =>
          idx === null ? null : (idx + 1) % visibleItems.length
        );
        setModalMode("artwork");
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((idx) =>
          idx === null
            ? null
            : (idx - 1 + visibleItems.length) % visibleItems.length
        );
        setModalMode("artwork");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, visibleItems.length]);

  const openItem = (index: number) => {
    setModalMode("artwork");
    setActiveIndex(index);
  };

  return (
    <section
      id="visual-gallery"
      className="relative bg-surface py-20 sm:py-24 border-b border-outline-variant/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-cyan-400" />
              <p className="text-label-caps text-cyan-500 dark:text-cyan-400">
                VISUAL &amp; ARCHITECTURE GALLERY
              </p>
            </div>
            <h2 className="text-headline-xl text-on-surface">
              Interactive Bento Showcase
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant max-w-xl">
              Click any studio visual to launch the full-screen lightbox, inspect
              system architecture, or switch live into its interactive widget lab.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-outline-variant/60 bg-surface-container-low p-1.5 w-fit">
            {CATEGORIES.map((cat) => {
              const selected = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setActiveIndex(null);
                  }}
                  className={`relative px-3.5 py-1.5 rounded-xl font-mono text-xs transition-colors cursor-pointer ${
                    selected
                      ? "text-on-primary font-semibold"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl bg-primary z-0"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => {
              const isWide =
                item.featuredSpan === "wide" && visibleItems.length > 3;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={isWide ? "md:col-span-2" : ""}
                >
                  <PointerSpotlightCard className="group h-full flex flex-col justify-between">
                    <button
                      type="button"
                      onClick={() => openItem(idx)}
                      className="relative block w-full overflow-hidden bg-[#07090e] text-left cursor-pointer"
                    >
                      <div
                        className={`relative w-full overflow-hidden ${
                          isWide ? "aspect-[16/9]" : "aspect-[16/10]"
                        }`}
                      >
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div
                          className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${item.accent} opacity-0 group-hover:opacity-60 transition-opacity duration-300`}
                        />
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <Badge
                            variant="glow"
                            className="bg-black/70 backdrop-blur-md border-white/15 text-white"
                          >
                            {item.category}
                          </Badge>
                        </div>
                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[11px] text-white">
                            <Expand className="h-3 w-3 text-cyan-400" />
                            Inspect
                          </span>
                        </div>
                      </div>
                    </button>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-1.5">
                        <h3 className="font-display text-lg font-semibold text-on-surface group-hover:text-cyan-400 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed line-clamp-2">
                          {item.subtitle}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-outline-variant/40">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-md border border-outline-variant/50 bg-surface px-2 py-0.5 font-mono text-[10px] text-on-surface-variant"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => openItem(idx)}
                          className="font-mono text-[11px] font-semibold text-cyan-500 dark:text-cyan-400 hover:underline cursor-pointer"
                        >
                          Open Lightbox →
                        </button>
                      </div>
                    </div>
                  </PointerSpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {limit && GALLERY_ITEMS.length > limit && (
          <div className="flex justify-center pt-2">
            <Button asChild variant="outline" size="lg" className="rounded-xl font-mono text-xs uppercase tracking-wider">
              <Link href="/gallery">
                <Layers className="h-4 w-4 text-cyan-400" />
                View Full Studio Gallery ({GALLERY_ITEMS.length} Visuals)
              </Link>
            </Button>
          </div>
        )}
      </div>

      {/* Full-Screen Interactive Lightbox Modal */}
      <Dialog
        open={activeIndex !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <DialogContent className="sm:max-w-4xl p-0 overflow-hidden bg-surface-container-lowest border-outline-variant/80">
          {activeItem && (
            <div className="flex flex-col">
              {/* Top Modal Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant/50 px-5 py-4 pr-12 bg-surface-container-low">
                <DialogHeader>
                  <div className="flex items-center gap-2">
                    <Badge variant="glow">{activeItem.category}</Badge>
                    <span className="font-mono text-[11px] text-on-surface-variant">
                      {(activeIndex ?? 0) + 1} / {visibleItems.length}
                    </span>
                  </div>
                  <DialogTitle className="mt-1">{activeItem.title}</DialogTitle>
                  <DialogDescription className="text-xs sm:text-sm">
                    {activeItem.subtitle}
                  </DialogDescription>
                </DialogHeader>

                {activeItem.projectSlug &&
                  activeItem.projectSlug !== "saurabh-dev" && (
                    <div className="flex items-center gap-1 rounded-xl border border-outline-variant/60 bg-surface p-1">
                      <button
                        type="button"
                        onClick={() => setModalMode("artwork")}
                        className={`rounded-lg px-3 py-1.5 font-mono text-xs cursor-pointer transition-colors ${
                          modalMode === "artwork"
                            ? "bg-primary text-on-primary font-semibold"
                            : "text-on-surface-variant hover:text-on-surface"
                        }`}
                      >
                        Visual Artwork
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalMode("widget")}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs cursor-pointer transition-colors ${
                          modalMode === "widget"
                            ? "bg-primary text-on-primary font-semibold"
                            : "text-on-surface-variant hover:text-on-surface"
                        }`}
                      >
                        <Play className="h-3 w-3" />
                        Interactive Lab
                      </button>
                    </div>
                  )}
              </div>

              {/* Modal Body */}
              <div className="p-5 bg-surface max-h-[68vh] overflow-y-auto">
                {modalMode === "artwork" ? (
                  <div className="relative h-[52vh] w-full overflow-hidden rounded-xl border border-outline-variant/60 bg-[#07090e]">
                    <Image
                      src={activeItem.image}
                      alt={activeItem.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                ) : (
                  activeItem.projectSlug && (
                    <ProjectWidget slug={activeItem.projectSlug} />
                  )
                )}
              </div>

              {/* Bottom Modal Footer & Prev/Next */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant/50 px-5 py-3.5 bg-surface-container-low">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setActiveIndex((idx) =>
                        idx === null
                          ? 0
                          : (idx - 1 + visibleItems.length) %
                            visibleItems.length
                      );
                      setModalMode("artwork");
                    }}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Prev
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setActiveIndex((idx) =>
                        idx === null ? 0 : (idx + 1) % visibleItems.length
                      );
                      setModalMode("artwork");
                    }}
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {activeItem.projectSlug && (
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/projects/${activeItem.projectSlug}`}>
                        Case Study
                      </Link>
                    </Button>
                  )}
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={activeItem.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  </Button>
                  {activeItem.liveUrl && (
                    <Button asChild size="sm">
                      <a
                        href={activeItem.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live Site
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
