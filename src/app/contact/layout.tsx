import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Saurabh Rajpoot about internships and software engineering roles.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
