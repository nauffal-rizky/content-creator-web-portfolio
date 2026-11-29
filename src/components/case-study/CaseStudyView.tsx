import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Play,
  CheckCircle2,
  Calendar,
  User,
  Briefcase,
  Wrench,
  Package,
  ExternalLink,
  FolderOpen,
  Film,
  FileText,
} from "lucide-react";
import { Project } from "../../types";

interface CaseStudyViewProps {
  project: Project;
  allProjects: Project[];
  onBack: () => void;
  onSelectProject: (slug: string) => void;
  onOpenVideo: (project: Project, initialClipIndex?: number) => void;
}

export const CaseStudyView: React.FC<CaseStudyViewProps> = ({
  project,
  allProjects,
  onBack,
  onSelectProject,
  onOpenVideo,
}) => {
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);
  const [showInlineEmbed, setShowInlineEmbed] = useState(false);

  useEffect(() => {
    setSelectedMediaIndex(0);
    setShowInlineEmbed(false);
  }, [project.slug]);

  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  const mediaItems =
    project.mediaItems && project.mediaItems.length > 0
      ? project.mediaItems
      : project.externalUrl
        ? [
            {
              label: project.title,
              url: project.externalUrl,
              embedUrl: project.embedUrl,
              kind: (project.videoType === "design" ? "folder" : "video") as
                | "video"
                | "folder"
                | "document",
            },
          ]
        : [];

  const activeMedia = mediaItems[selectedMediaIndex] || null;

  return (
    <article className="py-10 md:py-16 space-y-16 max-w-7xl mx-auto px-6">
      {/* Top Back Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to All Works</span>
        </button>

        <span className="font-mono text-xs text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
          Case Study · {project.year}
        </span>
      </div>

      {/* Hero Header */}
      <div className="space-y-6 max-w-4xl">
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            {project.client} · {project.categoryLabel}
          </span>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight [text-wrap:balance]">
            {project.title}
          </h1>
        </div>
        <p className="text-base sm:text-xl text-slate-300 leading-relaxed font-light">
          {project.summary}
        </p>

        {/* Direct Action Bar when Google Drive links are attached */}
        {mediaItems.length > 0 && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {activeMedia?.embedUrl && (
              <button
                onClick={() => setShowInlineEmbed((prev) => !prev)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                {activeMedia.kind === "folder" ? (
                  <FolderOpen className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 fill-slate-950" />
                )}
                <span>
                  {showInlineEmbed
                    ? "Show Cover Artwork"
                    : "Load Embedded Preview"}
                </span>
              </button>
            )}
            {activeMedia?.url && (
              <a
                href={activeMedia.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.12] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open in Google Drive</span>
                <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Multi-item switcher if project has multiple Google Drive clips (e.g. Story Motion Graphics) */}
      {mediaItems.length > 1 && (
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#121520] rounded-xl border border-white/[0.08] w-fit">
          {mediaItems.map((item, idx) => (
            <button
              key={item.url}
              onClick={() => {
                setSelectedMediaIndex(idx);
                setShowInlineEmbed(true);
              }}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 ${
                idx === selectedMediaIndex
                  ? "bg-amber-400 text-slate-950 font-semibold shadow-sm"
                  : "text-slate-300 hover:text-white hover:bg-white/[0.04]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Main Showcase Media Container */}
      <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-white/[0.1] shadow-2xl group">
        {showInlineEmbed && activeMedia?.embedUrl ? (
          <div>
            <div className="w-full aspect-video max-h-[640px] bg-[#090A0F]">
              <iframe
                key={activeMedia.embedUrl}
                src={activeMedia.embedUrl}
                title={activeMedia.label}
                allow="autoplay; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full h-full border-0"
              />
            </div>
            <div className="px-4 py-2.5 bg-[#0C0E15] border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>Preview blocked or unavailable in your browser?</span>
              <a
                href={activeMedia.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-amber-400 hover:text-amber-300 transition-colors"
              >
                <span>Open directly in Google Drive</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ) : (
          <div
            className={`w-full relative ${project.aspectRatio === "9:16" ? "aspect-[16/9] max-h-[500px]" : "aspect-video max-h-[640px]"}`}
          >
            <img
              src={project.coverImage}
              alt={project.title}
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30" />

            {/* Interactive Play / Preview Button */}
            <button
              type="button"
              onClick={() => onOpenVideo(project, selectedMediaIndex)}
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 group/play text-white"
              aria-label="Launch interactive media player"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-amber-400/90 text-slate-950 flex items-center justify-center shadow-xl group-hover/play:scale-110 group-hover/play:bg-amber-300 transition-all duration-300">
                {activeMedia?.kind === "folder" ? (
                  <FolderOpen className="w-8 h-8" />
                ) : activeMedia?.kind === "document" ? (
                  <FileText className="w-8 h-8" />
                ) : (
                  <Play className="w-8 h-8 fill-slate-950 ml-1" />
                )}
              </div>
              <span className="text-xs font-semibold tracking-wider uppercase text-white bg-slate-950/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
                {activeMedia?.kind === "folder"
                  ? "Preview Folder Archive"
                  : "Launch Interactive Media Player"}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Case Study Body: Split Content + Metadata Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Detailed Case Narrative */}
        <div className="lg:col-span-8 space-y-12">
          {/* Section 1: The Challenge */}
          <section className="space-y-4">
            <h2 className="text-2xl font-display font-bold text-white">
              The Objective & Challenge
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
              {project.challenge}
            </p>
          </section>

          {/* Section 2: Creative Concept */}
          <section className="space-y-4">
            <h2 className="text-2xl font-display font-bold text-white">
              Creative Concept & Direction
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
              {project.creativeConcept}
            </p>
          </section>

          {/* Section 3: Production Pipeline */}
          <section className="space-y-4">
            <h2 className="text-2xl font-display font-bold text-white">
              Production Execution & Pipeline
            </h2>
            <div className="space-y-3">
              {project.productionProcess.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl glass-card flex items-start gap-3.5"
                >
                  <span className="font-mono text-xs font-bold text-amber-400 mt-0.5 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: Documented Outcomes */}
          <section className="space-y-4">
            <h2 className="text-2xl font-display font-bold text-white">
              Key Results & Takeaways
            </h2>
            <div className="space-y-2.5">
              {project.outcomes.map((outcome, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 text-sm text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{outcome}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Sticky Metadata Sidebar Rail */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
          <div className="p-6 rounded-2xl glass-card space-y-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 border-b border-white/[0.08] pb-3">
              Project Specification
            </h3>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-slate-500" /> Showcase
                  / Client
                </span>
                <p className="font-medium text-white text-sm">
                  {project.client}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-slate-500" /> My Role
                </span>
                <p className="font-medium text-amber-300 text-sm">
                  {project.role}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" /> Timeline
                </span>
                <p className="font-mono text-slate-200 tabular-nums">
                  {project.year}
                </p>
              </div>

              {mediaItems.length > 0 && (
                <div className="space-y-2.5 pt-2 border-t border-white/[0.06]">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500" />{" "}
                    Project Files & Links
                  </span>
                  <div className="space-y-2">
                    {mediaItems.map((item) => (
                      <a
                        key={item.url}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white/[0.04] hover:bg-amber-400/10 border border-white/[0.08] hover:border-amber-400/30 text-slate-200 hover:text-amber-300 transition-colors"
                      >
                        <span className="flex items-center gap-2 truncate">
                          {item.kind === "folder" ? (
                            <FolderOpen className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          ) : item.kind === "document" ? (
                            <FileText className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          ) : (
                            <Film className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          )}
                          <span className="truncate font-medium">
                            {item.label}
                          </span>
                        </span>
                        <ExternalLink className="w-3 h-3 shrink-0 opacity-75" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-slate-500" /> Tools &
                  Suites
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-[11px] text-slate-300 bg-white/[0.05] px-2.5 py-1 rounded border border-white/[0.08]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 text-slate-500" /> Finished
                  Deliverables
                </span>
                <ul className="space-y-1.5 text-slate-300 text-[11px]">
                  {project.deliverables.map((d, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-amber-400 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Next Project Footer Navigation */}
      {nextProject && (
        <div className="pt-12 border-t border-white/[0.08]">
          <button
            type="button"
            onClick={() => {
              onSelectProject(nextProject.slug);
              const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
              ).matches;
              window.scrollTo({
                top: 0,
                behavior: reducedMotion ? "auto" : "smooth",
              });
            }}
            className="w-full text-left p-8 rounded-2xl glass-card hover:border-amber-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 transition-all cursor-pointer group flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Next Project
              </span>
              <h4 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-amber-400 transition-colors">
                {nextProject.title}
              </h4>
              <p className="text-xs text-slate-400">
                {nextProject.client} · {nextProject.categoryLabel}
              </p>
            </div>
            <div className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.05] group-hover:bg-amber-400 group-hover:text-slate-950 font-semibold text-xs transition-all whitespace-nowrap">
              <span>View Next Case Study</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      )}
    </article>
  );
};
