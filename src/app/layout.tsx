import type { Metadata } from "next";
import {
  Hanken_Grotesk,
  Inter,
  JetBrains_Mono,
  Source_Serif_4,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CommandPalette } from "@/components/CommandPalette";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectsProvider } from "@/components/ProjectsProvider";
import { PROFILE } from "@/data/portfolio";
import { fetchGitHubProjects } from "@/lib/github";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${PROFILE.name} — Software Developer`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.intro,
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  keywords: [
    "Saurabh Rajpoot",
    "Software Developer",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "Python",
    "VIT Bhopal",
    "Portfolio",
  ],
  openGraph: {
    title: `${PROFILE.name} — Software Developer`,
    description: PROFILE.intro,
    url: PROFILE.domain,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Software Developer`,
    description: PROFILE.intro,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const synced = await fetchGitHubProjects();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${hanken.variable} ${inter.variable} ${jetbrains.variable} ${sourceSerif.variable} dark`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark');}else{document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-surface text-on-surface selection:bg-cyan-400 selection:text-slate-950">
        <ThemeProvider>
          <ProjectsProvider
            initialProjects={synced.projects}
            initialSyncedAt={synced.lastSyncedAt}
            initialSource={synced.source}
          >
            <SmoothScrollProvider>
              <ScrollProgress />
              <CommandPalette />
              <Navbar />
              <main className="flex-1 pt-16">{children}</main>
              <Footer />
            </SmoothScrollProvider>
          </ProjectsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
