import { Project } from "../types";

export type ResolvedRoute =
  | { view: "home"; normalizedPath: "/" }
  | { view: "works"; normalizedPath: "/works" }
  | { view: "about"; normalizedPath: "/about" | "/process" }
  | { view: "contact"; normalizedPath: "/contact" }
  | { view: "case-study"; normalizedPath: string; project: Project }
  | { view: "not-found"; normalizedPath: string };

export interface RouteMetadata {
  title: string;
  description: string;
}

const DEFAULT_TITLE = "Naufal Rizky — Content Creator & Multimedia Portfolio";
const DEFAULT_DESCRIPTION =
  "Official portfolio of Naufal Rizky: Content Creator & Multimedia Specialist specializing in cinematic video production, short-form storytelling, motion graphics, and digital content strategy.";

export function normalizePath(rawPath: string): string {
  const pathOnly = (rawPath || "/").split("?")[0].split("#")[0];
  const collapsed = pathOnly.replace(/\/+/g, "/");
  if (!collapsed || collapsed === "/") return "/";
  const withLeadingSlash = collapsed.startsWith("/")
    ? collapsed
    : `/${collapsed}`;
  const trimmed = withLeadingSlash.replace(/\/+$/, "");
  return trimmed || "/";
}

export function resolveRoute(
  rawPath: string,
  projects: Project[],
): ResolvedRoute {
  const normalizedPath = normalizePath(rawPath);

  if (normalizedPath === "/") {
    return { view: "home", normalizedPath: "/" };
  }

  if (normalizedPath === "/works") {
    return { view: "works", normalizedPath: "/works" };
  }

  if (normalizedPath === "/about" || normalizedPath === "/process") {
    return { view: "about", normalizedPath };
  }

  if (normalizedPath === "/contact") {
    return { view: "contact", normalizedPath: "/contact" };
  }

  if (normalizedPath.startsWith("/works/")) {
    const slug = normalizedPath.slice("/works/".length);
    if (slug && !slug.includes("/")) {
      const matched = projects.find((p) => p.slug === slug);
      if (matched) {
        return { view: "case-study", normalizedPath, project: matched };
      }
    }
  }

  return { view: "not-found", normalizedPath };
}

export function getRouteMetadata(route: ResolvedRoute): RouteMetadata {
  switch (route.view) {
    case "home":
      return {
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
      };
    case "works":
      return {
        title: "Selected Works | Naufal Rizky — Content Creator Portfolio",
        description:
          "Browse cinematic videos, vertical story motion graphics, motion design, product packaging, and social media carousels by Naufal Rizky.",
      };
    case "about":
      return {
        title:
          route.normalizedPath === "/process"
            ? "Creative Process & Background | Naufal Rizky"
            : "About & Experience | Naufal Rizky",
        description:
          "Explore Naufal Rizky’s 4-step content production pipeline, 4+ years of agency and independent work experience, and Information Systems academic background.",
      };
    case "contact":
      return {
        title: "Contact & Inquiries | Naufal Rizky",
        description:
          "Get in touch with Naufal Rizky for commercial video direction, short-form reels, motion graphics, or full-time content creator roles.",
      };
    case "case-study":
      return {
        title: `${route.project.title} | Naufal Rizky`,
        description: route.project.summary,
      };
    case "not-found":
      return {
        title: "Page Not Found (404) | Naufal Rizky",
        description: DEFAULT_DESCRIPTION,
      };
  }
}
