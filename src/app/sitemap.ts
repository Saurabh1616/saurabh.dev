import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/portfolio";
import { fetchGitHubProjects } from "@/lib/github";

// Needed by the static export used for GitHub Pages.
export const dynamic = "force-static";
export const revalidate = 86400;

const PAGES = ["", "/projects", "/about", "/experience", "/open-source", "/writing", "/resume", "/contact"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects } = await fetchGitHubProjects();
  return [
    ...PAGES.map((path) => ({ url: `${PROFILE.customDomain}${path}` })),
    ...projects.map((project) => ({
      url: `${PROFILE.customDomain}/projects/${project.slug}`,
      ...(project.pushedAt ? { lastModified: project.pushedAt } : {}),
    })),
  ];
}
