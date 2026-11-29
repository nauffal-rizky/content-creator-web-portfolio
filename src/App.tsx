import { useState, useEffect, Suspense, lazy } from "react";
import { Navbar } from "./components/common/Navbar";
import { Footer } from "./components/common/Footer";
import { ErrorBoundary } from "./components/common/ErrorBoundary";
import { HeroSection } from "./components/home/HeroSection";
import { FeaturedWorks } from "./components/home/FeaturedWorks";
import { Capabilities } from "./components/home/Capabilities";
import { ExperienceStrip } from "./components/home/ExperienceStrip";
import { projectsData } from "./data/projects";
import { Project } from "./types";
import { getRouteMetadata, normalizePath, resolveRoute } from "./utils/routing";

const AboutView = lazy(() =>
  import("./components/about/AboutView").then((m) => ({
    default: m.AboutView,
  })),
);
const WorksGallery = lazy(() =>
  import("./components/works/WorksGallery").then((m) => ({
    default: m.WorksGallery,
  })),
);
const CaseStudyView = lazy(() =>
  import("./components/case-study/CaseStudyView").then((m) => ({
    default: m.CaseStudyView,
  })),
);
const ContactView = lazy(() =>
  import("./components/contact/ContactView").then((m) => ({
    default: m.ContactView,
  })),
);
const NotFoundView = lazy(() =>
  import("./components/common/NotFoundView").then((m) => ({
    default: m.NotFoundView,
  })),
);
const VideoModal = lazy(() =>
  import("./components/common/VideoModal").then((m) => ({
    default: m.VideoModal,
  })),
);

function RouteFallback() {
  return (
    <div className="py-24 max-w-7xl mx-auto px-6 flex items-center justify-center">
      <div
        className="w-6 h-6 rounded-full border-2 border-amber-400 border-t-transparent animate-spin"
        aria-label="Loading view"
      />
    </div>
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return normalizePath(window.location.pathname || "/");
  });
  const [activeVideoProject, setActiveVideoProject] = useState<Project | null>(
    null,
  );
  const [activeVideoIndex, setActiveVideoIndex] = useState<number>(0);

  const openVideoModal = (proj: Project, initialClipIndex = 0) => {
    setActiveVideoIndex(initialClipIndex);
    setActiveVideoProject(proj);
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname || "/"));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const route = resolveRoute(currentPath, projectsData);

  // Sync per-route title, description, and canonical/OG URL
  useEffect(() => {
    const meta = getRouteMetadata(route);
    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute("content", meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", meta.description);

    const currentUrl = `${window.location.origin}${route.normalizedPath}`;
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.setAttribute("href", currentUrl);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", currentUrl);
  }, [route]);

  const navigateTo = (path: string) => {
    const target = normalizePath(path);
    setCurrentPath(target);
    window.history.pushState({}, "", target);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#090A0F] text-slate-100 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-amber-400 focus:text-slate-950 focus:font-semibold focus:text-xs"
      >
        Skip to main content
      </a>

      {/* Universal 3-Zone Sticky Navbar */}
      <Navbar currentPath={route.normalizedPath} onNavigate={navigateTo} />

      {/* Main Content Area */}
      <main id="main-content" className="flex-1">
        <ErrorBoundary>
          <Suspense fallback={<RouteFallback />}>
            {route.view === "case-study" ? (
              <CaseStudyView
                project={route.project}
                allProjects={projectsData}
                onBack={() => navigateTo("/works")}
                onSelectProject={(slug) => navigateTo(`/works/${slug}`)}
                onOpenVideo={openVideoModal}
              />
            ) : route.view === "about" ? (
              <AboutView onNavigate={navigateTo} />
            ) : route.view === "works" ? (
              <WorksGallery
                projects={projectsData}
                onSelectProject={(slug) => navigateTo(`/works/${slug}`)}
                onOpenVideo={(proj) => openVideoModal(proj, 0)}
              />
            ) : route.view === "contact" ? (
              <ContactView />
            ) : route.view === "not-found" ? (
              <NotFoundView
                requestedPath={route.normalizedPath}
                onNavigate={navigateTo}
              />
            ) : (
              <>
                <HeroSection
                  onNavigate={navigateTo}
                  onOpenVideo={(proj) => openVideoModal(proj, 0)}
                />
                <FeaturedWorks
                  projects={projectsData}
                  onSelectProject={(slug) => navigateTo(`/works/${slug}`)}
                  onOpenVideo={openVideoModal}
                  onViewAll={() => navigateTo("/works")}
                />
                <Capabilities onNavigate={navigateTo} />
                <ExperienceStrip onNavigate={navigateTo} />
              </>
            )}
          </Suspense>
        </ErrorBoundary>
      </main>

      {/* Universal Editorial Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Interactive Video Modal (Lazy loaded only when opened) */}
      {activeVideoProject && (
        <Suspense fallback={null}>
          <VideoModal
            project={activeVideoProject}
            initialIndex={activeVideoIndex}
            onClose={() => {
              setActiveVideoProject(null);
              setActiveVideoIndex(0);
            }}
          />
        </Suspense>
      )}
    </div>
  );
}
