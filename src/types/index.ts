export type ProjectCategory =
  | "all"
  | "commercial-video"
  | "short-form"
  | "documentary"
  | "motion-design"
  | "brand-design";

export interface ProjectMediaItem {
  label: string;
  url: string;
  embedUrl?: string;
  kind: "video" | "folder" | "document";
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  role: string;
  coverImage: string;
  aspectRatio: "16:9" | "9:16" | "4:3";
  featured: boolean;
  summary: string;
  challenge: string;
  creativeConcept: string;
  productionProcess: string[];
  tools: string[];
  deliverables: string[];
  outcomes: string[];
  videoUrl?: string;
  videoType?:
    | "reel"
    | "commercial"
    | "documentary"
    | "tutorial"
    | "motion"
    | "design";
  externalUrl?: string;
  embedUrl?: string;
  mediaItems?: ProjectMediaItem[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  type:
    | "Agency Contract"
    | "Independent Brand"
    | "Institutional"
    | "Foundation";
  description: string;
  responsibilities: string[];
  tools: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  gpa: string;
  coursework: string[];
}

export interface SkillGroup {
  category: string;
  iconName: string;
  skills: { name: string; level: string; note: string }[];
}

export interface ProfileData {
  name: string;
  title: string;
  headline: string;
  location: string;
  email: string;
  cvPath: string;
  bioShort: string;
  bioStory: string[];
  philosophy: string;
  socials: {
    platform: string;
    url: string;
    handle: string;
  }[];
  metrics: {
    value: string;
    unit: string;
    label: string;
    context: string;
  }[];
}
