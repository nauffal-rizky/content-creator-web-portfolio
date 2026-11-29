import { SkillGroup } from '../types';

export const skillsData: SkillGroup[] = [
  {
    category: "Video Production & Editing",
    iconName: "Video",
    skills: [
      { name: "Adobe Premiere Pro", level: "Advanced", note: "Primary editing suite for long-form recaps & commercial cuts" },
      { name: "CapCut Desktop", level: "Advanced", note: "Rapid short-form dynamic pacing & kinetic effects" },
      { name: "Motion Graphics", level: "Proficient", note: "Dynamic titles, kinetic code syntax & visual overlays" },
      { name: "Audio Syncing & Design", level: "Proficient", note: "Multi-track audio cleanup, voice leveling & sound design" },
      { name: "Color Grading", level: "Proficient", note: "Mood-driven tone curves, LUT application & skin balance" },
      { name: "Camera Operation", level: "Advanced", note: "DSLR/mirrorless filming, manual focus, framing & lighting" }
    ]
  },
  {
    category: "Graphic Design & Packaging",
    iconName: "Palette",
    skills: [
      { name: "Adobe Photoshop", level: "Proficient", note: "Asset treatment, photo manipulation & key visuals" },
      { name: "Canva Pro", level: "Advanced", note: "Rapid carousel layouts & social media templates" },
      { name: "Social Media Carousels", level: "Advanced", note: "High-retention multi-slide educational storytelling" },
      { name: "Product Packaging Layout", level: "Proficient", note: "Label design & visual brand identity" },
      { name: "Typography & Hierarchy", level: "Advanced", note: "Editorial layout, font pairing & reader pacing" }
    ]
  },
  {
    category: "Content Strategy & Marketing",
    iconName: "TrendingUp",
    skills: [
      { name: "End-to-End Content Planning", level: "Advanced", note: "30-day multi-platform calendars & campaign briefs" },
      { name: "Scriptwriting & Storyboarding", level: "Advanced", note: "High-hook retention scripts & visual breakdowns" },
      { name: "Copywriting & Captions", level: "Advanced", note: "Persuasive hooks, call-to-actions & SEO descriptions" },
      { name: "Trend & Algorithm Analysis", level: "Proficient", note: "TikTok & Instagram retention metrics optimization" },
      { name: "Campaign Execution", level: "Advanced", note: "Concept-to-publishing delivery for agency & personal brands" }
    ]
  },
  {
    category: "Workflow & Technical Acumen",
    iconName: "Cpu",
    skills: [
      { name: "AI Creative Tools", level: "Advanced", note: "Ideation & script optimization using Gemini, Claude & ChatGPT" },
      { name: "Information Systems Acumen", level: "Academics", note: "Data structures, database design & systems analysis" },
      { name: "Talent Coaching & Direction", level: "Proficient", note: "Directing on-camera expression, voice delivery & body posture" },
      { name: "Rapid Agile Turnaround", level: "Advanced", note: "Tight production schedules with zero compromise on quality" }
    ]
  }
];
