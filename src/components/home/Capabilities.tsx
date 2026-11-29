import React from "react";
import { Video, Film, Palette, Sparkles, ArrowRight } from "lucide-react";

interface CapabilitiesProps {
  onNavigate: (path: string) => void;
}

export const Capabilities: React.FC<CapabilitiesProps> = ({ onNavigate }) => {
  const capabilities = [
    {
      index: "01",
      title: "Video Production & On-Set Direction",
      desc: "Directing shoots from talent coaching to multi-camera framing. Full mastery of Adobe Premiere Pro, color grading curves, and pacing for commercial reels and documentaries.",
      deliverables: [
        "Commercial Short Reels",
        "Documentary Recaps",
        "Shoot Direction & Camera Operation",
        "Color Grading & Audio Syncing",
      ],
      icon: Video,
    },
    {
      index: "02",
      title: "Short-Form Storytelling & Tech Reels",
      desc: "Creating high-retention vertical videos on TikTok and Instagram. Converting complex logic and educational topics into fast, engaging scripts with animated typography.",
      deliverables: [
        "Kinetic Code Walkthroughs",
        "Script Breakdowns",
        "Retention Hook Optimization",
        "Multi-Part Educational Campaigns",
      ],
      icon: Film,
    },
    {
      index: "03",
      title: "Graphic Design & Packaging Layouts",
      desc: "Crafting multi-slide educational carousels, promotional catalogs, and physical product packaging using Canva and Photoshop with strict visual brand consistency.",
      deliverables: [
        "Instagram Carousels",
        "Product Packaging Mockups",
        "Print & Digital Catalogs",
        "Visual Brand Systems",
      ],
      icon: Palette,
    },
    {
      index: "04",
      title: "Content Strategy & Systems Thinking",
      desc: "Grounded in Information Systems fundamentals (GPA 3.68). Utilizing AI tools (Gemini, Claude, ChatGPT) to optimize production workflows, ideation, and publishing roadmaps.",
      deliverables: [
        "30-Day Content Calendars",
        "AI Script Optimization",
        "Algorithm Insights & Traffic",
        "Cross-Platform Workflow Systems",
      ],
      icon: Sparkles,
    },
  ];

  return (
    <section className="py-20 border-t border-white/[0.08] bg-[#0A0C13]">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="space-y-3 max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            Disciplines & Services
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
            Creative Capabilities
          </h2>
          <p className="text-sm md:text-base text-slate-400 leading-relaxed">
            Bridging technical understanding with visual artistry to deliver
            turnkey multimedia solutions for agencies, brands, and digital
            audiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.index}
                className="p-8 rounded-2xl glass-card hover:border-white/[0.18] transition-all duration-300 space-y-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-amber-400">
                      {item.index}.
                    </span>
                    <div className="p-2.5 rounded-lg bg-white/[0.04] text-amber-400">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-xl font-display font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-white/[0.08]">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
                    Typical Deliverables
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                    {item.deliverables.map((del) => (
                      <div key={del} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80 shrink-0" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Strip */}
        <div className="p-8 rounded-2xl bg-gradient-to-r from-amber-500/10 via-white/[0.03] to-transparent border border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-display font-bold text-white">
              Have a custom video or content project in mind?
            </h4>
            <p className="text-xs text-slate-400">
              Available for agency contract roles, freelance video production,
              and creative consulting.
            </p>
          </div>
          <button
            onClick={() => onNavigate("/contact")}
            className="flex items-center gap-2 px-5 py-3 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-md"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
