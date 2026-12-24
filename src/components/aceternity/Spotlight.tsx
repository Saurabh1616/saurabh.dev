"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function Spotlight({
  className,
  fill = "rgba(56, 189, 248, 0.22)",
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      className={cn(
        "animate-spotlight pointer-events-none absolute z-[1] h-[169%] w-[138%] lg:w-[84%] opacity-0",
        className
      )}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 3787 2842"
      fill="none"
    >
      <g filter="url(#spotlight-filter)">
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill={fill}
        />
      </g>
      <defs>
        <filter
          id="spotlight-filter"
          x="0.860352"
          y="0.838989"
          width="3785.16"
          height="2840.26"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="151"
            result="effect1_foregroundBlur_1065_8"
          />
        </filter>
      </defs>
    </svg>
  );
}

const METEOR_SEEDS = [
  { left: "8%", delay: "0.4s", duration: "4.6s" },
  { left: "22%", delay: "1.8s", duration: "5.2s" },
  { left: "38%", delay: "0.9s", duration: "4.1s" },
  { left: "54%", delay: "2.7s", duration: "5.8s" },
  { left: "68%", delay: "1.1s", duration: "4.4s" },
  { left: "82%", delay: "3.3s", duration: "5.0s" },
  { left: "92%", delay: "2.1s", duration: "4.8s" },
];

export function Meteors({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      {METEOR_SEEDS.map((m, idx) => (
        <span
          key={idx}
          style={{
            top: "-10px",
            left: m.left,
            animationDelay: m.delay,
            animationDuration: m.duration,
          }}
          className="animate-meteor absolute h-0.5 w-0.5 rotate-[215deg] rounded-full bg-cyan-300 shadow-[0_0_0_1px_#ffffff20] before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:w-[58px] before:h-[1px] before:bg-gradient-to-r before:from-cyan-400 before:to-transparent"
        />
      ))}
    </div>
  );
}

export function PointerSpotlightCard({
  children,
  className,
  glowColor = "rgba(56, 189, 248, 0.16)",
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((prev) => ({ ...prev, active: false }))}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-outline-variant/60 bg-surface-container-low/80 backdrop-blur-md transition-colors duration-300 hover:border-cyan-400/40",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${glowColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
