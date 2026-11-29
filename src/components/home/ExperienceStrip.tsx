import React from "react";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { experienceData } from "../../data/experience";

interface ExperienceStripProps {
  onNavigate: (path: string) => void;
}

export const ExperienceStrip: React.FC<ExperienceStripProps> = ({
  onNavigate,
}) => {
  return (
    <section className="py-20 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Verified Track Record
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
              Work Experience & Roles
            </h2>
            <p className="text-sm md:text-base text-slate-400 leading-relaxed">
              Demonstrated history delivering commercial visual assets,
              independent channels, and event coverage.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("/about")}
            className="flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors group shrink-0"
          >
            <span>Full Background & Skills</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        <div className="space-y-4">
          {experienceData.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => onNavigate("/about")}
              className="w-full text-left p-6 rounded-xl glass-card hover:border-amber-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 transition-all cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-display font-bold text-white group-hover:text-amber-400 transition-colors">
                    {item.organization}
                  </h3>
                  <span className="text-xs text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20 font-medium">
                    {item.type}
                  </span>
                </div>
                <p className="text-sm text-slate-300">{item.role}</p>
              </div>

              <div className="flex items-center gap-6 text-xs text-slate-400 shrink-0">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-mono tabular-nums">{item.period}</span>
                </div>
                <div className="flex items-center gap-1.5 hidden sm:flex">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{item.location}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-400 transition-colors" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
