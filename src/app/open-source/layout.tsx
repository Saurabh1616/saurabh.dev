import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Open source",
  description: "Open-source work by Saurabh Rajpoot on GitHub.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
