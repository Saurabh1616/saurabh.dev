"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ProjectItem } from "@/data/portfolio";
import {
  GITHUB_USERNAME,
  computeKeyMetrics,
  mergeGitHubReposWithCurated,
  type GitHubRepo,
} from "@/lib/github";

const CACHE_KEY = `saurabh-gh-repos-v1-${GITHUB_USERNAME.toLowerCase()}`;
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

interface CachedPayload {
  repos: GitHubRepo[];
  fetchedAt: string;
}

interface ProjectsContextValue {
  projects: ProjectItem[];
  metrics: Array<{ value: string; label: string }>;
  lastSyncedAt: string | null;
  source: "github" | "fallback";
  isRefreshing: boolean;
  refreshError: string | null;
  refreshFromGitHub: () => Promise<void>;
}

const ProjectsContext = createContext<ProjectsContextValue | null>(null);

export function ProjectsProvider({
  initialProjects,
  initialSyncedAt,
  initialSource,
  children,
}: {
  initialProjects: ProjectItem[];
  initialSyncedAt: string | null;
  initialSource: "github" | "fallback";
  children: React.ReactNode;
}) {
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(initialSyncedAt);
  const [source, setSource] = useState<"github" | "fallback">(initialSource);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState<string | null>(null);

  const fetchLive = useCallback(async (force = false) => {
    try {
      if (!force) {
        const raw = window.sessionStorage.getItem(CACHE_KEY);
        if (raw) {
          const cached = JSON.parse(raw) as CachedPayload;
          const age = Date.now() - Date.parse(cached.fetchedAt);
          if (Array.isArray(cached.repos) && age < CACHE_TTL_MS) {
            setProjects(mergeGitHubReposWithCurated(cached.repos));
            setLastSyncedAt(cached.fetchedAt);
            setSource("github");
            return;
          }
        }
      }

      setIsRefreshing(true);
      setRefreshError(null);

      const res = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=100`,
        {
          headers: { Accept: "application/vnd.github+json" },
        }
      );

      if (!res.ok) {
        throw new Error(`GitHub API ${res.status}`);
      }

      const repos = (await res.json()) as GitHubRepo[];
      if (!Array.isArray(repos)) {
        throw new Error("Invalid GitHub response");
      }

      const fetchedAt = new Date().toISOString();
      const payload: CachedPayload = { repos, fetchedAt };
      try {
        window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage quota errors
      }

      setProjects(mergeGitHubReposWithCurated(repos));
      setLastSyncedAt(fetchedAt);
      setSource("github");
    } catch (err) {
      if (force) {
        setRefreshError(
          err instanceof Error ? err.message : "Could not reach GitHub API"
        );
      }
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function syncOnMount() {
      try {
        const raw = window.sessionStorage.getItem(CACHE_KEY);
        if (raw) {
          const cached = JSON.parse(raw) as CachedPayload;
          const age = Date.now() - Date.parse(cached.fetchedAt);
          if (Array.isArray(cached.repos) && age < CACHE_TTL_MS) {
            await Promise.resolve();
            if (!cancelled) {
              setProjects(mergeGitHubReposWithCurated(cached.repos));
              setLastSyncedAt(cached.fetchedAt);
              setSource("github");
            }
            return;
          }
        }

        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=100`,
          {
            headers: { Accept: "application/vnd.github+json" },
          }
        );
        if (!res.ok) return;

        const repos = (await res.json()) as GitHubRepo[];
        if (!Array.isArray(repos) || cancelled) return;

        const fetchedAt = new Date().toISOString();
        try {
          window.sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ repos, fetchedAt } satisfies CachedPayload)
          );
        } catch {
          // Ignore storage quota errors
        }

        setProjects(mergeGitHubReposWithCurated(repos));
        setLastSyncedAt(fetchedAt);
        setSource("github");
      } catch {
        // Keep server-rendered projects silently on network/rate-limit errors
      }
    }

    void syncOnMount();
    return () => {
      cancelled = true;
    };
  }, []);

  const metrics = useMemo(() => computeKeyMetrics(projects), [projects]);

  const value = useMemo<ProjectsContextValue>(
    () => ({
      projects,
      metrics,
      lastSyncedAt,
      source,
      isRefreshing,
      refreshError,
      refreshFromGitHub: () => fetchLive(true),
    }),
    [projects, metrics, lastSyncedAt, source, isRefreshing, refreshError, fetchLive]
  );

  return (
    <ProjectsContext.Provider value={value}>
      {children}
    </ProjectsContext.Provider>
  );
}

export function useProjects(): ProjectsContextValue {
  const ctx = useContext(ProjectsContext);
  if (!ctx) {
    throw new Error("useProjects must be used inside <ProjectsProvider>");
  }
  return ctx;
}
