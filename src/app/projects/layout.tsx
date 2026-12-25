import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Web platforms, AI tools and data projects built by Saurabh Rajpoot.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
