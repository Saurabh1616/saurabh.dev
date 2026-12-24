import {
  PROFILE,
  PROJECTS,
  type ProjectItem,
} from "@/data/portfolio";

export const GITHUB_USERNAME = PROFILE.handle;

/** Repositories intentionally omitted from the portfolio project showcase. */
const EXCLUDED_REPOS = new Set([
  "saurabh1616",
  "saurabh1616.github.io",
]);

/** Raw GitHub REST API repository shape (subset we read). */
export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  fork: boolean;
  archived?: boolean;
  default_branch: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
}

export interface SyncedPortfolioData {
  projects: ProjectItem[];
  lastSyncedAt: string | null;
  source: "github" | "fallback";
}

export function extractRepoName(item: ProjectItem): string {
  if (item.repoName) return item.repoName.toLowerCase();
  const match = item.githubUrl.match(/github\.com\/[^/]+\/([^/?#]+)/i);
  return (match?.[1] ?? item.slug).toLowerCase();
}

export function repoNameToSlug(repoName: string): string {
  return repoName
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatRepoTitle(repoName: string): string {
  return repoName
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function normalizeUrl(url: string | null | undefined): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function inferCategory(repo: GitHubRepo): ProjectItem["category"] {
  const haystack = [
    repo.name,
    repo.description ?? "",
    repo.language ?? "",
    ...(repo.topics ?? []),
  ]
    .join(" ")
    .toLowerCase();

  if (
    /\b(ai|ml|rag|llm|gemini|groq|scikit|tensorflow|pytorch|machine-learning|nlp|vector-search)\b/.test(
      haystack
    )
  ) {
    return "AI & ML";
  }
  if (
    /\b(telegram-bot|bot|scraper|automation|crawler|github-actions|pipeline)\b/.test(
      haystack
    ) ||
    (repo.language ?? "").toLowerCase() === "python"
  ) {
    return "Python & Automation";
  }
  if (
    /\b(java|cli|dsa|leetcode|c\+\+|cpp)\b/.test(haystack) ||
    (repo.language ?? "").toLowerCase() === "java"
  ) {
    return "Java & CLI";
  }
  if (
    /\b(fullstack|full-stack|nextjs|next\.js|express|prisma|supabase|mongodb|postgresql|backend|api)\b/.test(
      haystack
    )
  ) {
    return "Full-Stack";
  }
  return "Frontend & Tools";
}

function formatTopicBadge(topic: string): string {
  const overrides: Record<string, string> = {
    nextjs: "Next.js",
    "next-js": "Next.js",
    typescript: "TypeScript",
    javascript: "JavaScript",
    tailwindcss: "Tailwind CSS",
    nodejs: "Node.js",
    mongodb: "MongoDB",
    postgresql: "PostgreSQL",
    "gemini-api": "Gemini API",
    "telegram-bot": "Telegram Bot",
    "vit-bhopal": "VIT Bhopal",
    html5: "HTML5",
    css3: "CSS3",
    "pdf-export": "PDF Export",
    "vector-search": "Vector Search",
    "qr-code": "QR Code",
  };
  if (overrides[topic.toLowerCase()]) return overrides[topic.toLowerCase()];
  return topic
    .split("-")
    .map((w) => (w.length <= 2 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(" ");
}

export function mapGitHubRepoToProject(repo: GitHubRepo): ProjectItem {
  const topics = (repo.topics ?? []).filter(Boolean);
  const language = repo.language ?? "Mixed";
  const homepage = normalizeUrl(repo.homepage);
  const eyebrowParts = [
    language.toUpperCase(),
    ...topics.slice(0, 2).map((t) => t.replace(/-/g, " ").toUpperCase()),
  ];
  const shortDesc =
    repo.description?.trim() ||
    `Public ${language} repository from github.com/${GITHUB_USERNAME}/${repo.name}.`;

  const stack =
    topics.length > 0
      ? [
          ...(repo.language ? [repo.language] : []),
          ...topics.map(formatTopicBadge),
        ]
          .filter((v, i, arr) => arr.findIndex((x) => x.toLowerCase() === v.toLowerCase()) === i)
          .slice(0, 7)
      : [language, "GitHub"];

  return {
    slug: repoNameToSlug(repo.name),
    repoName: repo.name,
    name: formatRepoTitle(repo.name),
    eyebrow: eyebrowParts.slice(0, 3).join(" / "),
    category: inferCategory(repo),
    shortDesc,
    longDesc: shortDesc,
    highlights: [
      `Auto-synced directly from GitHub (${repo.full_name})`,
      `Primary language: ${language}${topics.length ? ` · Topics: ${topics.slice(0, 5).join(", ")}` : ""}`,
      homepage
        ? `Live deployment detected at ${homepage}`
        : `Open-source repository with ${repo.stargazers_count} stars and ${repo.forks_count} forks`,
    ],
    stack,
    githubUrl: repo.html_url,
    liveUrl: homepage,
    featured: false,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    pushedAt: repo.pushed_at,
    topics,
    source: "github",
    language,
  };
}

/**
 * Merges live GitHub repositories with curated portfolio metadata.
 * - Curated projects keep their rich descriptions, highlights, architecture notes, and metrics.
 * - Stars, forks, pushedAt, topics, and missing liveUrls update automatically from GitHub.
 * - Brand-new public non-fork repos appear automatically with no code edits required.
 */
export function mergeGitHubReposWithCurated(repos: GitHubRepo[]): ProjectItem[] {
  const curatedByRepo = new Map<string, ProjectItem>();
  PROJECTS.forEach((item) => {
    curatedByRepo.set(extractRepoName(item), item);
  });

  const seenRepos = new Set<string>();
  const merged: ProjectItem[] = [];

  // 1. Preserve curated projects first, enriched with live GitHub telemetry.
  for (const curated of PROJECTS) {
    const key = extractRepoName(curated);
    seenRepos.add(key);
    const live = repos.find((r) => r.name.toLowerCase() === key);
    if (!live) {
      merged.push({ ...curated, source: "curated" });
      continue;
    }

    const liveHomepage = normalizeUrl(live.homepage);
    merged.push({
      ...curated,
      repoName: live.name,
      githubUrl: live.html_url || curated.githubUrl,
      liveUrl: curated.liveUrl || liveHomepage,
      stars: live.stargazers_count,
      forks: live.forks_count,
      pushedAt: live.pushed_at,
      topics: live.topics ?? curated.topics,
      source: "curated",
    });
  }

  // 2. Append any newly pushed public non-fork repos not yet curated.
  const newRepos = repos
    .filter((repo) => {
      const lower = repo.name.toLowerCase();
      return (
        !repo.fork &&
        !EXCLUDED_REPOS.has(lower) &&
        !seenRepos.has(lower)
      );
    })
    .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at));

  for (const repo of newRepos) {
    merged.push(mapGitHubRepoToProject(repo));
  }

  return merged;
}

export function computeKeyMetrics(projects: ProjectItem[]) {
  const liveCount = projects.filter((p) => Boolean(p.liveUrl)).length;
  return [
    {
      value: `${projects.length}`,
      label: "Public GitHub repositories synced",
    },
    {
      value: `${liveCount}`,
      label: "Live deployments on Vercel, Render & Netlify",
    },
    {
      value: "173+",
      label: "Credit cards indexed in CardScope India",
    },
    {
      value: "VIT '29",
      label: "B.Tech CSE (AI & ML) · VIT Bhopal",
    },
  ];
}

export function formatRelativeDate(isoDate?: string): string | null {
  if (!isoDate) return null;
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) return null;
  const diffDays = Math.floor((Date.now() - timestamp) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return "Updated today";
  if (diffDays === 1) return "Updated yesterday";
  if (diffDays < 30) return `Updated ${diffDays}d ago`;
  return new Date(timestamp).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function buildGitHubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "saurabh.dev-portfolio",
  };
  if (typeof process !== "undefined" && process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

/**
 * Fetches all public repositories from GitHub (server-side / build-time)
 * with 1-hour ISR revalidation and automatic fallback to curated data.
 */
export async function fetchGitHubProjects(): Promise<SyncedPortfolioData> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=100`,
      {
        headers: buildGitHubHeaders(),
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      throw new Error(`GitHub API returned ${res.status}`);
    }

    const repos = (await res.json()) as GitHubRepo[];
    if (!Array.isArray(repos)) {
      throw new Error("Unexpected GitHub API payload");
    }

    return {
      projects: mergeGitHubReposWithCurated(repos),
      lastSyncedAt: new Date().toISOString(),
      source: "github",
    };
  } catch {
    return {
      projects: PROJECTS.map((p) => ({ ...p, source: "curated" })),
      lastSyncedAt: null,
      source: "fallback",
    };
  }
}

/**
 * Fetches a README excerpt for auto-discovered repos so `/projects/[slug]`
 * still presents rich project documentation beyond the one-line description.
 */
export async function fetchGitHubRepoReadme(
  repoName: string
): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_USERNAME}/${repoName}/readme`,
      {
        headers: {
          ...buildGitHubHeaders(),
          Accept: "application/vnd.github.raw+json",
        },
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return null;
    const text = await res.text();
    const cleaned = text
      .replace(/```[\s\S]*?```/g, "")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/<[^>]+>/g, "")
      .trim();
    return cleaned.slice(0, 2400) || null;
  } catch {
    return null;
  }
}
