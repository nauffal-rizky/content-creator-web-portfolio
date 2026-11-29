import React from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Project } from "../../types";

interface FeaturedWorksProps {
  projects: Project[];
  onSelectProject: (slug: string) => void;
  onOpenVideo: (project: Project, initialClipIndex?: number) => void;
  onViewAll: () => void;
}

export const FeaturedWorks: React.FC<FeaturedWorksProps> = ({
  projects,
  onSelectProject,
  onOpenVideo,
  onViewAll,
}) => {
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const flagship = featured[0];
  const secondary = featured.slice(1, 3);
  const isVerticalFlagship = flagship?.aspectRatio === "9:16";

  return (
    <section className="py-20 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Selected Portfolio
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight [text-wrap:balance]">
              Featured Case Studies
            </h2>
            <p className="text-sm md:text-base text-slate-400 leading-relaxed">
              Real projects executing end-to-end creative direction, camera
              operation, and post-production editing for agencies and
              independent platforms.
            </p>
          </div>
          <button
            onClick={onViewAll}
            className="flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors group whitespace-nowrap shrink-0"
          >
            <span>View All Works ({projects.length})</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* Main Flagship (Span 8) */}
          {flagship && (
            <div className="lg:col-span-8 flex flex-col justify-between p-6 sm:p-7 rounded-2xl glass-card group hover:border-white/[0.18] transition-all duration-300">
              {isVerticalFlagship ? (
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-7 flex-1 items-stretch">
                  {/* True 9:16 Vertical Media Frame */}
                  <div className="sm:col-span-6 flex items-stretch">
                    <div className="relative w-full aspect-[9/16] rounded-xl overflow-hidden bg-slate-950">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={flagship.coverImage}
                        alt={flagship.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent" />

                      <button
                        onClick={() => onOpenVideo(flagship, 0)}
                        className="absolute bottom-4 right-4 z-10 flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <Play className="w-3.5 h-3.5 fill-slate-950 shrink-0" />
                        <span>Watch Preview</span>
                      </button>
                    </div>
                  </div>

                  {/* Editorial Info & Series Breakdown */}
                  <div className="sm:col-span-6 flex flex-col justify-between gap-5 py-1">
                    <div className="space-y-4">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                          <span className="text-amber-400 font-medium">
                            {flagship.client}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {flagship.year}
                          </span>
                        </div>

                        <h3 className="text-2xl sm:text-[26px] font-display font-bold text-white group-hover:text-amber-400 transition-colors leading-tight [text-wrap:balance]">
                          {flagship.title}
                        </h3>

                        <p className="text-xs font-medium text-slate-400">
                          {flagship.role}
                        </p>
                      </div>

                      <p className="text-sm text-slate-300 leading-relaxed">
                        {flagship.summary}
                      </p>

                      {/* Creative Concept */}
                      <div className="pt-4 border-t border-white/[0.08] space-y-1.5">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                          Creative Direction
                        </span>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {flagship.creativeConcept}
                        </p>
                      </div>
                    </div>

                    {/* Clean Hairline List of Clips or Deliverables */}
                    <div className="space-y-4">
                      {flagship.mediaItems && flagship.mediaItems.length > 1 ? (
                        <div className="space-y-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                            Series Clips ({flagship.mediaItems.length} Parts)
                          </span>
                          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                            {flagship.mediaItems.map((item, idx) => (
                              <button
                                key={item.url}
                                onClick={() => onOpenVideo(flagship, idx)}
                                className="w-full py-2.5 flex items-center justify-between gap-3 text-left text-xs text-slate-200 hover:text-amber-400 transition-colors group/row"
                              >
                                <span className="flex items-center gap-3 min-w-0">
                                  <span className="font-mono tabular-nums text-[11px] text-amber-400/90 shrink-0">
                                    {String(idx + 1).padStart(2, "0")}
                                  </span>
                                  <span className="truncate font-medium">
                                    {item.label}
                                  </span>
                                </span>
                                <span className="flex items-center gap-1 text-[11px] text-slate-400 group-hover/row:text-amber-400 whitespace-nowrap shrink-0">
                                  <Play className="w-3 h-3 fill-current" />
                                  <span>Preview</span>
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                            Key Deliverables
                          </span>
                          <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                            {flagship.deliverables
                              .slice(0, 3)
                              .map((item, idx) => (
                                <li
                                  key={idx}
                                  className="py-2.5 text-xs text-slate-300 flex items-center gap-2.5"
                                >
                                  <span className="font-mono tabular-nums text-[11px] text-amber-400/90 shrink-0">
                                    {String(idx + 1).padStart(2, "0")}
                                  </span>
                                  <span className="truncate">{item}</span>
                                </li>
                              ))}
                          </ul>
                        </div>
                      )}

                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {flagship.tools.slice(0, 4).join(" · ")}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 flex-1">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-950">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={flagship.coverImage}
                      alt={flagship.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />

                    <button
                      onClick={() => onOpenVideo(flagship)}
                      className="absolute bottom-4 right-4 z-10 flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Play className="w-3.5 h-3.5 fill-slate-950 shrink-0" />
                      <span>Watch Preview</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className="text-amber-400 font-medium">
                        {flagship.client}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{flagship.role}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {flagship.year}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-amber-400 transition-colors">
                      {flagship.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
                      {flagship.summary}
                    </p>
                  </div>
                </div>
              )}

              {/* Flagship Footer Actions */}
              <div className="pt-5 mt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{flagship.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {flagship.aspectRatio}
                  </span>
                </div>
                <div className="flex items-center gap-5 shrink-0">
                  {flagship.externalUrl && (
                    <a
                      href={flagship.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-slate-300 hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
                    >
                      Open in Drive
                    </a>
                  )}
                  <button
                    onClick={() => onSelectProject(flagship.slug)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-white hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Secondary Stack (Span 4: Widescreen 16:9 Cards) */}
          <div className="lg:col-span-4 flex flex-col gap-6 lg:gap-7">
            {secondary.map((project) => (
              <div
                key={project.id}
                className="p-5 sm:p-6 rounded-2xl glass-card group hover:border-white/[0.18] transition-all duration-300 flex flex-col justify-between flex-1"
              >
                <div className="space-y-4">
                  {/* Full-width 16:9 Thumbnail */}
                  <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-900">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                    <button
                      onClick={() => onOpenVideo(project)}
                      className="absolute inset-0 m-auto w-11 h-11 rounded-full bg-amber-400/95 hover:bg-amber-300 text-slate-950 flex items-center justify-center hover:scale-110 transition-all shadow-lg"
                      aria-label={`Play ${project.title}`}
                    >
                      <Play className="w-4 h-4 fill-slate-950 ml-0.5" />
                    </button>
                  </div>

                  {/* Info */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                      <span className="text-amber-400 font-medium truncate">
                        {project.client}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums shrink-0">
                        {project.year}
                      </span>
                    </div>
                    <h4 className="text-base sm:text-[17px] font-display font-bold text-white group-hover:text-amber-400 transition-colors leading-snug line-clamp-2">
                      {project.title}
                    </h4>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-white/[0.08] flex items-center justify-between text-xs gap-3">
                  <span className="text-[11px] text-slate-400 truncate">
                    {project.role}
                  </span>
                  <div className="flex items-center gap-3.5 shrink-0">
                    {project.externalUrl && (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-300 hover:text-amber-400 transition-colors font-medium whitespace-nowrap"
                      >
                        Drive
                      </a>
                    )}
                    <button
                      onClick={() => onSelectProject(project.slug)}
                      className="flex items-center gap-1 font-semibold text-white hover:text-amber-400 transition-colors whitespace-nowrap"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
