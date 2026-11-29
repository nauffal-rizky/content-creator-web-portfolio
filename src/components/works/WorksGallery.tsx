import React, { useState } from "react";
import {
  ArrowUpRight,
  Play,
  Filter,
  ExternalLink,
  FolderOpen,
  FileText,
} from "lucide-react";
import { Project, ProjectCategory } from "../../types";

interface WorksGalleryProps {
  projects: Project[];
  onSelectProject: (slug: string) => void;
  onOpenVideo: (project: Project) => void;
}

export const WorksGallery: React.FC<WorksGalleryProps> = ({
  projects,
  onSelectProject,
  onOpenVideo,
}) => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const filterCategories: { label: string; value: ProjectCategory }[] = [
    { label: "All Projects", value: "all" },
    { label: "Commercial Video", value: "commercial-video" },
    { label: "Short-Form & Reels", value: "short-form" },
    { label: "Motion & Design", value: "motion-design" },
    { label: "Brand & Catalogs", value: "brand-design" },
    { label: "Documentary", value: "documentary" },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="py-12 md:py-20 space-y-12 max-w-7xl mx-auto px-6">
      {/* Editorial Page Header */}
      <div className="space-y-4 max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
          Portfolio Archive
        </span>
        <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight [text-wrap:balance]">
          Selected Creative Works
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-light">
          A curated collection of cinematic video productions, motion graphics,
          story reels, product packaging, catalogs, and social media carousels.
        </p>
      </div>

      {/* Segmented Filter Control Bar (Accessible Functional Buttons) */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#121520] rounded-xl border border-white/[0.08] w-fit">
        {filterCategories.map((cat) => {
          const isActive = activeFilter === cat.value;
          return (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 ${
                isActive
                  ? "bg-amber-400 text-slate-950 font-semibold shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="p-16 rounded-2xl glass-card text-center space-y-4 max-w-lg mx-auto">
          <Filter className="w-8 h-8 text-slate-500 mx-auto" />
          <h3 className="text-lg font-display font-bold text-white">
            No projects found in this category
          </h3>
          <p className="text-xs text-slate-400">
            Try selecting another category or view all projects.
          </p>
          <button
            onClick={() => setActiveFilter("all")}
            className="px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-400 rounded-lg hover:bg-amber-300"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Responsive Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
        {filteredProjects.map((project, index) => {
          const isWide = index === 0 || index % 3 === 0;
          const colSpanClass = isWide ? "lg:col-span-7" : "lg:col-span-5";
          const isVertical = project.aspectRatio === "9:16";
          const primaryMediaKind = project.mediaItems?.[0]?.kind;

          return (
            <div
              key={project.id}
              className={`${colSpanClass} p-6 sm:p-7 rounded-2xl glass-card flex flex-col justify-between group hover:border-white/[0.2] transition-all duration-300`}
            >
              <div className="space-y-5">
                {/* Visual Thumbnail & Preview Trigger */}
                <div
                  className={`relative rounded-xl overflow-hidden bg-slate-900 ${
                    isVertical ? "aspect-[9/12] max-h-[380px]" : "aspect-video"
                  }`}
                >
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />

                  {/* Subtle Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />

                  {/* Play / Preview Button */}
                  <button
                    onClick={() => onOpenVideo(project)}
                    className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-amber-400/90 text-slate-950 flex items-center justify-center hover:scale-110 transition-transform shadow-lg group/play"
                    aria-label={`Preview ${project.title}`}
                  >
                    {primaryMediaKind === "folder" ? (
                      <FolderOpen className="w-5 h-5" />
                    ) : primaryMediaKind === "document" ? (
                      <FileText className="w-5 h-5" />
                    ) : (
                      <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
                    )}
                  </button>

                  {/* Top Overlay Labels */}
                  <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="text-[11px] font-mono tracking-wider uppercase text-amber-300 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded border border-white/10 truncate">
                      {project.categoryLabel}
                    </span>
                    {project.mediaItems && project.mediaItems.length > 1 && (
                      <span className="text-[11px] font-mono text-white bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded border border-white/10 tabular-nums whitespace-nowrap shrink-0">
                        {project.mediaItems.length} Clips
                      </span>
                    )}
                  </div>
                </div>

                {/* Content Block */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="text-amber-400 font-medium truncate">
                      {project.client}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums shrink-0">
                      {project.year}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{project.role}</span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-white leading-snug">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project.slug)}
                      className="text-left group-hover:text-amber-400 hover:text-amber-400 focus-visible:outline-none focus-visible:text-amber-400 transition-colors cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-5 mt-5 border-t border-white/[0.08] flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5 max-w-[55%]">
                  {project.tools.slice(0, 2).map((tool) => (
                    <span
                      key={tool}
                      className="text-[10px] text-slate-400 bg-white/[0.04] px-2 py-0.5 rounded border border-white/[0.06] truncate"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  {project.externalUrl && (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Drive</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <button
                    onClick={() => onSelectProject(project.slug)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
