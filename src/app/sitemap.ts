import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SERVICE_CONTENT } from "@/lib/services-content";
import { LOCAL_TOWNS } from "@/lib/local-pages";
import { HELP_PAGES } from "@/lib/help-content";
import PAGE_DATES from "@/lib/page-dates.json";

// Real last-changed dates (scripts/page-dates.mjs). A page missing from the
// file is new, so the build date is honest for it.
const DATES: Record<string, { date: string }> = PAGE_DATES;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString().slice(0, 10);
  // /terms and /cookie-policy are noindexed (Aug 2026 data panel) so they must
  // not be submitted here: sitemap + noindex together trigger GSC's
  // "excluded by noindex" indexing-issue emails.
  const staticRoutes = [
    "",
    "/services",
    "/areas",
    "/about",
    "/reviews",
    "/recent-work",
    "/contact",
    "/privacy-policy",
  ];
  const serviceRoutes = SERVICE_CONTENT.map((s) => `/services/${s.slug}`);
  const helpRoutes = ["/help", ...HELP_PAGES.map((h) => `/help/${h.slug}`)];
  const localRoutes = LOCAL_TOWNS.map((t) => `/${t.slug}`);

  function priority(path: string) {
    if (path === "") return 1;
    if (path === "/areas") return 0.8;
    if (path.startsWith("/services")) return 0.8;
    if (localRoutes.includes(path)) return 0.7;
    if (path.startsWith("/help")) return 0.6;
    return 0.5;
  }

  return [...staticRoutes, ...serviceRoutes, ...localRoutes, ...helpRoutes].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: DATES[path]?.date ?? now,
    changeFrequency: "monthly",
    priority: priority(path),
  }));
}
