import React from "react";
import { ArrowUpRight, Play, Download, CheckCircle2 } from "lucide-react";
import { profileData } from "../../data/profile";
import { projectsData } from "../../data/projects";
import { Project } from "../../types";
import heroCinematicImg from "../..//assets/images/cinematic_nora.jpg";

interface HeroSectionProps {
  onNavigate: (path: string) => void;
  onOpenVideo: (project: Project) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenVideo,
}) => {
  const featuredReelProject =
    projectsData.find((p) => p.id === "video-cinematic") || projectsData[0];

  return (
    <section className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute -bottom-20 left-10 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Split-screen Hero (Strict 2-Column Balance at 1440px) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 space-y-6">
            {/* Editorial Kicker (Unboxed clean text) */}
            <div className="flex items-center gap-2 text-xs font-medium text-amber-400 tracking-wide uppercase">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-400" />
              <span className="sm:text-xs text-xs">Bogor, West Java</span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-300">
                Content Creator & Multimedia Specialist
              </span>
            </div>

            {/* Main Headline (Balanced display type) */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.08] [text-wrap:balance]">
              Crafting High-Impact{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-amber-300">
                Visual Stories
              </span>{" "}
              from Concept to Cut.
            </h1>

            {/* Lead Narrative */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-light">
              Over 4 years of directing shoots, post-producing cinematic reels,
              and building high-retention digital media. Powered by creative
              direction and an academic foundation in Information Systems.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate("/works")}
                className="flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 active:scale-98 rounded-xl shadow-lg shadow-amber-400/10 transition-all whitespace-nowrap"
              >
                <span>Explore Works</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("/contact")}
                className="flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] rounded-xl transition-colors whitespace-nowrap"
              >
                <span>Get in Touch</span>
              </button>

              <a
                href={profileData.cvPath}
                download="CV_Naufal_Nur_Rizky_Content_Creator.pdf"
                className="flex items-center gap-2 px-4 py-3.5 text-sm font-medium text-slate-400 hover:text-amber-400 transition-colors whitespace-nowrap"
                title="Download verified PDF curriculum vitae"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Verified Quick Highlights */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-400 border-t border-white/[0.08]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>End-to-End Production</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Premiere Pro & CapCut Suite</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Info Systems GPA 3.68</span>
              </div>
            </div>
          </div>

          {/* Right Column: Cinematic Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative group rounded-2xl p-2.5 bg-gradient-to-b from-white/[0.12] to-white/[0.03] border border-white/[0.1] shadow-2xl">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900">
                <img
                  src={heroCinematicImg}
                  alt="Naufal Rizky directing on-set camera production"
                  width={1376}
                  height={768}
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Visual Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                {/* Interactive Play Reel Overlay */}
                <button
                  type="button"
                  onClick={() => onOpenVideo(featuredReelProject)}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white group/btn"
                  aria-label="Play showreel preview"
                >
                  <div className="w-16 h-16 rounded-full bg-amber-400/90 text-slate-950 flex items-center justify-center shadow-xl group-hover/btn:scale-110 group-hover/btn:bg-amber-300 transition-all duration-300">
                    <Play className="w-7 h-7 fill-slate-950 ml-1" />
                  </div>
                  <span className="text-xs font-semibold tracking-wider uppercase text-white bg-slate-950/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                    Play Production Reel
                  </span>
                </button>

                {/* Bottom Card Metadata (Unboxed) */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                  <div>
                    <span className="font-semibold block text-sm">
                      Video Cinematic
                    </span>
                    <span className="text-slate-300 text-[11px]">
                      Directed & Edited by Naufal Nur Rizky
                    </span>
                  </div>
                  <span className="font-mono tabular-nums text-[11px] text-amber-300 bg-black/40 px-2 py-0.5 rounded">
                    REEL MASTER
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Verified Credentials Row Below Split (Spatial Rule Compliance) */}
        <div className="mt-16 pt-10 border-t border-white/[0.08] grid grid-cols-2 md:grid-cols-4 gap-6">
          {profileData.metrics.map((metric, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl lg:text-4xl font-display font-bold text-white tracking-tight tabular-nums">
                  {metric.value}
                </span>
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-wide">
                  {metric.unit}
                </span>
              </div>
              <h4 className="text-sm font-semibold text-slate-200">
                {metric.label}
              </h4>
              <p className="text-xs text-slate-400 leading-snug">
                {metric.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
