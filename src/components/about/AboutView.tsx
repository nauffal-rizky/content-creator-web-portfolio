import React from "react";
import {
  Download,
  GraduationCap,
  CheckCircle,
  ArrowRight,
  Video,
  Palette,
  TrendingUp,
  Cpu,
  Calendar,
  MapPin,
} from "lucide-react";
import { profileData } from "../../data/profile";
import { experienceData, educationData } from "../../data/experience";
import { skillsData } from "../../data/skills";

interface AboutViewProps {
  onNavigate: (path: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  const iconMap: Record<string, React.ElementType> = {
    Video,
    Palette,
    TrendingUp,
    Cpu,
  };

  const processSteps = [
    {
      num: "01",
      title: "Strategy & Script Breakdown",
      desc: "Audience retention analysis, hook formulation, scriptwriting, and multi-platform publishing calendar planning.",
    },
    {
      num: "02",
      title: "On-Set Direction & Capture",
      desc: "Talent coaching, camera angles, multi-camera audio setup, and dynamic location/prop styling.",
    },
    {
      num: "03",
      title: "Post-Production & Polish",
      desc: "Pacing cuts in Premiere Pro & CapCut, sound leveling, kinetic typography, and mood-tailored color grading.",
    },
    {
      num: "04",
      title: "Optimization & Asset Packaging",
      desc: "Exporting optimized multi-aspect deliverables, social carousels, packaging mockups, and performance tracking.",
    },
  ];

  return (
    <div className="py-12 md:py-20 space-y-24">
      {/* Editorial Profile Header */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Bio Column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                About Naufal Rizky
              </span>
              <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
                Bridging Visual Storytelling with Systems Thinking.
              </h1>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-slate-300 leading-relaxed font-light">
              {profileData.bioStory.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Creative Philosophy Quote */}
            <div className="p-6 rounded-xl bg-white/[0.03] border-l-2 border-amber-400 text-slate-200 italic text-sm md:text-base leading-relaxed">
              "{profileData.philosophy}"
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={profileData.cvPath}
                download="CV_Naufal_Nur_Rizky_Content_Creator.pdf"
                className="flex items-center gap-2 px-5 py-3 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-md transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Download Official CV (PDF)</span>
              </a>

              <button
                onClick={() => onNavigate("/contact")}
                className="flex items-center gap-2 px-5 py-3 text-xs font-medium text-slate-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Inquire for Roles / Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: Quick Profile Card & Key Details */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl glass-card space-y-6">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                  Quick Profile
                </span>
                <h3 className="text-xl font-display font-bold text-white">
                  {profileData.name}
                </h3>
                <p className="text-xs text-amber-400">{profileData.title}</p>
              </div>

              <div className="space-y-3 text-xs text-slate-300 border-t border-white/[0.08] pt-4">
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-slate-400">Based In:</span>
                  <span className="font-medium text-white">
                    Bogor, West Java, ID
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-slate-400">Experience:</span>
                  <span className="font-medium text-white">4+ Years</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-slate-400">Education:</span>
                  <span className="font-medium text-white">
                    B.S. Information Systems
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-slate-400">Current GPA:</span>
                  <span className="font-mono font-bold text-amber-400">
                    3.68 / 4.00
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-slate-400">Availability:</span>
                  <span className="font-medium text-white">
                    Agency Roles & Freelance
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  Active Channels
                </span>
                <div className="flex flex-col gap-2">
                  {profileData.socials.map((s) => {
                    const isExternal = !s.url.startsWith("mailto:");
                    return (
                      <a
                        key={s.platform}
                        href={s.url}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.06] text-xs text-slate-300 transition-colors"
                      >
                        <span>{s.platform}</span>
                        <span className="text-amber-400 font-mono">
                          {s.handle}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Production Process */}
      <section className="max-w-7xl mx-auto px-6 space-y-10">
        <div className="space-y-2 max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            Creative Methodology
          </span>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">
            How I Bring Stories to Life
          </h2>
          <p className="text-sm text-slate-400">
            A battle-tested production pipeline ensuring on-time delivery,
            creative consistency, and measurable audience retention.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step) => (
            <div
              key={step.num}
              className="p-6 rounded-xl glass-card space-y-3 relative group hover:border-amber-400/40 transition-colors"
            >
              <span className="font-mono text-2xl font-bold text-amber-400/80">
                {step.num}
              </span>
              <h3 className="text-base font-display font-bold text-white">
                {step.title}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Work Experience Timeline */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="space-y-2 max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            Professional History
          </span>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">
            Verified Work Experience
          </h2>
          <p className="text-sm text-slate-400">
            Exact roles, responsibilities, and creative tools from my
            professional background.
          </p>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:left-4 md:before:left-5.5 before:w-0.5 before:bg-white/[0.08]">
          {experienceData.map((exp) => (
            <div key={exp.id} className="relative pl-12 md:pl-16 space-y-4">
              {/* Timeline marker */}
              <div className="absolute left-0.5 md:left-1 top-2 w-7.5 h-7.5 md:w-10 md:h-10  rounded-full bg-amber-400 border-4 border-[#090A0F]" />

              <div className="p-6 sm:p-8 rounded-2xl glass-card space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.06] pb-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-display font-bold text-white">
                        {exp.organization}
                      </h3>
                      <span className="text-xs text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20 font-medium">
                        {exp.type}
                      </span>
                    </div>
                    <p className="text-sm text-slate-300 font-medium mt-0.5">
                      {exp.role}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1 font-mono tabular-nums">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      {exp.period}
                    </span>
                    <span className="hidden sm:inline">·</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {exp.description}
                </p>

                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Key Contributions & Responsibilities
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {exp.responsibilities.map((resp, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 leading-relaxed"
                      >
                        <CheckCircle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center gap-2">
                  <span className="text-[11px] text-slate-400 mr-2">
                    Tools:
                  </span>
                  {exp.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-[11px] text-slate-300 bg-white/[0.04] px-2.5 py-1 rounded-md border border-white/[0.06]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Academic Rigor */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="p-8 rounded-2xl glass-card space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-amber-400/10 text-amber-400">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
                  Academic Foundation
                </span>
                <h3 className="text-2xl font-display font-bold text-white">
                  {educationData.institution}
                </h3>
                <p className="text-sm text-slate-300">{educationData.degree}</p>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <div className="text-2xl font-display font-bold text-amber-400 font-mono tabular-nums">
                GPA {educationData.gpa}
              </div>
              <span className="text-xs text-slate-400 font-mono">
                {educationData.period} · {educationData.location}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Relevant Coursework & Technical Competencies
            </span>
            <div className="flex flex-wrap gap-2.5">
              {educationData.coursework.map((course) => (
                <span
                  key={course}
                  className="text-xs text-slate-200 bg-white/[0.05] border border-white/[0.08] px-3 py-1.5 rounded-lg"
                >
                  {course}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-400 pt-1 leading-relaxed">
              This academic background equips me with systems architecture
              thinking, structured data handling, and technical literacy to
              communicate complex engineering and tech concepts effortlessly.
            </p>
          </div>
        </div>
      </section>

      {/* Software & Skills Matrix */}
      <section className="max-w-7xl mx-auto px-6 space-y-10">
        <div className="space-y-2 max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            Technical Proficiency
          </span>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">
            Software & Creative Toolstack
          </h2>
          <p className="text-sm text-slate-400">
            A categorized breakdown of software suites and operational
            abilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsData.map((group) => {
            const Icon = iconMap[group.iconName] || Video;
            return (
              <div
                key={group.category}
                className="p-8 rounded-2xl glass-card space-y-6"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-amber-400/10 text-amber-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-white">
                    {group.category}
                  </h3>
                </div>

                <div className="space-y-4">
                  {group.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-200">
                          {skill.name}
                        </span>
                        <span className="text-amber-400 font-medium text-[11px]">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400">{skill.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
