import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/portfolio";

// Needed by the static export used for GitHub Pages.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${PROFILE.customDomain}/sitemap.xml`,
  };
}
