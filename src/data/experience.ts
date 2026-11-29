import { ExperienceItem, EducationItem } from '../types';

export const experienceData: ExperienceItem[] = [
  {
    id: "angka-tiga",
    organization: "Angka Tiga Official",
    role: "Content Creator (Contract)",
    location: "Bogor, Indonesia",
    period: "May 2026 — August 2026",
    type: "Agency Contract",
    description: "Spearheaded end-to-end content production for key agency clients, directing visual strategies to elevate brand identity and digital presence across multiple platforms.",
    responsibilities: [
      "Directed visual strategies and developed comprehensive 30-day content plans to streamline multi-platform publishing and campaign objectives.",
      "Produced, shot, and edited cinematic short reels, documentary-style videos, and motion graphics using Adobe Premiere Pro and CapCut Desktop.",
      "Designed engaging social media carousels, promotional catalogs, and product packaging layouts utilizing Canva and Adobe Photoshop.",
      "Directed end-to-end content shooting sessions: oversaw talent coaching (expression and delivery), camera angles, location selection, and prop styling.",
      "Managed strict project timelines and collaborated seamlessly with the operational team to ensure all creative deliverables met client expectations."
    ],
    tools: [
      "Adobe Premiere Pro",
      "CapCut Desktop",
      "Adobe Photoshop",
      "Canva",
      "Talent Direction & Studio Lighting"
    ]
  },
  {
    id: "dn-studio",
    organization: "D&N Studio (Independent Brand)",
    role: "Founder & Creative Service Provider",
    location: "Bogor, Indonesia",
    period: "2026 — Present",
    isCurrent: true,
    type: "Independent Brand",
    description: "Established an independent creative brand offering professional video editing and graphic design services directly to businesses and creators.",
    responsibilities: [
      "Handled end-to-end content production independently, from conceptualization and filming to post-production editing using CapCut and Canva.",
      "Managed social media publishing workflows, including writing engaging captions to build online presence and attract prospective clients.",
      "Conducted direct client communications, pitching, and project negotiations to secure service agreements and fulfill client expectations."
    ],
    tools: [
      "CapCut Desktop",
      "Canva Pro",
      "Adobe Photoshop",
      "Client Management & Pitching"
    ]
  },
  {
    id: "second-code",
    organization: "2econd.code (Independent Brand)",
    role: "Educational Content Creator & Social Media Manager",
    location: "Bogor, Indonesia",
    period: "2022 — Present",
    isCurrent: true,
    type: "Independent Brand",
    description: "Founded and currently manage an educational tech channel across TikTok and Instagram, focusing on programming, coding tutorials, and digital literacy.",
    responsibilities: [
      "Developed and executed multi-part social media campaigns, managing everything from script breakdowns to publication scheduling.",
      "Wrote compelling copy, scripts, and captions designed to maximize audience retention and foster community engagement.",
      "Optimized content formats using digital trends, algorithm insights, and interactive editing techniques to consistently drive organic traffic."
    ],
    tools: [
      "CapCut Desktop",
      "Adobe Premiere Pro",
      "Motion Graphics",
      "Scriptwriting & Storyboarding",
      "TikTok & Instagram Analytics"
    ]
  },
  {
    id: "bem-kominfo",
    organization: "BEM KOMINFO Universitas Binaniaga Indonesia",
    role: "Content Creator & Operations Staff",
    location: "Bogor, Indonesia",
    period: "Feb 2024 — May 2025",
    type: "Institutional",
    description: "Produced promotional media campaigns and supported technical audiovisual operations for student executive body initiatives.",
    responsibilities: [
      "Wrote, designed, and produced carousel visuals and promotional videos for the organization's Instagram and TikTok campaigns.",
      "Collaborated with the creative team to prepare promotional materials and supported the logistical setup for organizational events."
    ],
    tools: [
      "Canva",
      "Adobe Photoshop",
      "CapCut Desktop",
      "Audiovisual Equipment Logistics"
    ]
  },
  {
    id: "yayasan-cipta-mandiri",
    organization: "Yayasan Cipta Mandiri",
    role: "Multimedia Team & Event Documenter",
    location: "Bogor, Indonesia",
    period: "Jan 2022 — Present",
    isCurrent: true,
    type: "Foundation",
    description: "Documented diverse foundation events using professional camera gear, producing high-definition recap films and promotional materials.",
    responsibilities: [
      "Operated and maintained professional camera equipment to document various foundation events, ensuring high-quality raw footage.",
      "Executed post-production video editing using Adobe Premiere Pro, delivering polished event recaps and promotional materials for the foundation.",
      "Assisted in the logistical setup of multimedia equipment, adapting quickly to different event environments and spatial constraints."
    ],
    tools: [
      "Camera Equipment Operation",
      "Adobe Premiere Pro",
      "Event Lighting Setup",
      "Audio Recording & Syncing"
    ]
  }
];

export const educationData: EducationItem = {
  institution: "Universitas Binaniaga Indonesia",
  degree: "Bachelor of Information Systems",
  location: "Bogor, Indonesia",
  period: "September 2024 — Present",
  gpa: "3.68",
  coursework: [
    "Object-Oriented Programming",
    "Database Management Systems",
    "Information Systems Analysis",
    "IT Infrastructure",
    "Algorithms & Data Structures"
  ]
};
