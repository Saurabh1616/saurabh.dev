import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Saurabh Rajpoot: skills, projects and education.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
