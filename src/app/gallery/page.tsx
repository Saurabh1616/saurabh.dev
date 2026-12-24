import type { Metadata } from "next";
import { VisualGallery } from "@/components/VisualGallery";

export const metadata: Metadata = {
  title: "Visual Gallery",
  description:
    "Interactive studio gallery of system architecture visuals, UI concepts, and live project labs.",
};

export default function GalleryPage() {
  return (
    <div className="bg-surface">
      <VisualGallery />
    </div>
  );
}
