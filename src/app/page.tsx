"use client";

import { AceternityHero } from "@/components/aceternity/AceternityHero";
import { TechMarqueeSection } from "@/components/TechMarqueeSection";
import { KineticHomeShowcase } from "@/components/KineticHomeShowcase";
import { VisualGallery } from "@/components/VisualGallery";
import { InteractiveTerminal } from "@/components/InteractiveTerminal";

export default function HomePage() {
  const openCommandPalette = () => {
    window.dispatchEvent(new Event("open-command-palette"));
  };

  return (
    <div>
      <AceternityHero onOpenCommand={openCommandPalette} />
      <TechMarqueeSection />
      <VisualGallery limit={6} />
      <InteractiveTerminal />
      <KineticHomeShowcase />
    </div>
  );
}
