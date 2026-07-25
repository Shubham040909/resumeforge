import { ResumeTemplate, ResumeData } from "@/types/resume";

export type TemplateCategory = "Minimal" | "Executive" | "Creative" | "Photo" | "Classic";

export interface TemplateMeta {
  id: ResumeTemplate;
  label: string;
  description: string;
  categories: TemplateCategory[];
  /** Small swatch colors used by the compact picker in the builder. */
  colors: [string, string, string];
}

export const TEMPLATES: TemplateMeta[] = [
  { id: "modern", label: "Modern", description: "Clean, contemporary design with a bold color header.", categories: ["Minimal"], colors: ["#4338ca", "#6366f1", "#e0e7ff"] },
  { id: "classic", label: "Classic", description: "Timeless, professional style that works everywhere.", categories: ["Classic"], colors: ["#1f2937", "#374151", "#f9fafb"] },
  { id: "minimal", label: "Minimal", description: "Simple, elegant, and distraction-free.", categories: ["Minimal"], colors: ["#ffffff", "#6b7280", "#f3f4f6"] },
  { id: "creative", label: "Creative", description: "Stand out from the crowd with bold accents.", categories: ["Creative"], colors: ["#1e293b", "#f59e0b", "#fef3c7"] },
  { id: "executive", label: "Executive", description: "Senior leadership focused, understated confidence.", categories: ["Executive"], colors: ["#d97706", "#ffffff", "#92400e"] },
  { id: "premium-sidebar", label: "Sidebar", description: "Two-column layout with a dark sidebar for contact and skills.", categories: ["Executive", "Creative"], colors: ["#111827", "#a855f7", "#f5f3ff"] },
  { id: "premium-timeline", label: "Timeline", description: "Experience laid out along a visual timeline.", categories: ["Creative"], colors: ["#0f172a", "#059669", "#ecfdf5"] },
  { id: "creative-gradient", label: "Gradient", description: "Vivid gradient header for design and marketing roles.", categories: ["Creative"], colors: ["#6d28d9", "#db2777", "#fdf4ff"] },
  { id: "crimson-panel", label: "Crimson Panel", description: "Confident red accent panel with a classic layout.", categories: ["Executive"], colors: ["#b23b3d", "#ef8687", "#ffffff"] },
  { id: "diagonal-split", label: "Diagonal Split", description: "A modern diagonal-cut header that catches the eye.", categories: ["Creative"], colors: ["#3b0764", "#8b5cf6", "#ffffff"] },
  { id: "executive-gold", label: "Executive Gold", description: "Premium gold accents for senior and C-suite roles.", categories: ["Executive"], colors: ["#16222e", "#b48b3c", "#fdfcfa"] },
  { id: "header-banner", label: "Header Banner", description: "Full-width banner header with a strong first impression.", categories: ["Creative"], colors: ["#0f172a", "#92400e", "#ffffff"] },
  { id: "clean-minimal", label: "Clean", description: "Airy whitespace and a teal accent — minimal done right.", categories: ["Minimal"], colors: ["#111827", "#0d9488", "#ffffff"] },
  { id: "ocean-panel", label: "Ocean", description: "Cool blue tones with a structured, professional feel.", categories: ["Executive"], colors: ["#0c4a5e", "#0f7490", "#ffffff"] },
  { id: "swiss", label: "Swiss", description: "Grid-driven Swiss design style, crisp and precise.", categories: ["Minimal", "Classic"], colors: ["#111827", "#e11d48", "#ffffff"] },
  { id: "career-timeline", label: "Career Timeline", description: "Earthy tones with a career-journey timeline layout.", categories: ["Creative", "Classic"], colors: ["#1e3a2f", "#b45309", "#f5f4f0"] },
  { id: "photo-modern", label: "Photo Modern", description: "Minimal single-column design with a circular profile photo.", categories: ["Photo", "Minimal"], colors: ["#0f172a", "#2563eb", "#ffffff"] },
  { id: "photo-executive", label: "Photo Executive", description: "Dark executive sidebar with a large profile photo.", categories: ["Photo", "Executive"], colors: ["#111827", "#b48b3c", "#f5f3ff"] },
];

export const TEMPLATE_CATEGORIES: TemplateCategory[] = ["Minimal", "Executive", "Creative", "Photo", "Classic"];

/** Realistic sample data used to render true-to-life previews (gallery page, etc.) */
export const SAMPLE_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: "Avery Morgan",
    jobTitle: "Senior Product Designer",
    email: "avery.morgan@email.com",
    phone: "+1 (555) 234-8890",
    location: "Austin, TX",
    website: "averymorgan.design",
    linkedin: "linkedin.com/in/averymorgan",
    github: "",
    photoUrl: "",
  },
  summary:
    "Product designer with 8+ years crafting user-centered experiences for B2B SaaS platforms. Led design systems used by 40+ engineers and shipped features that grew activation by 32%.",
  workExperience: [
    {
      id: "w1",
      company: "Northwind Analytics",
      position: "Senior Product Designer",
      location: "Austin, TX",
      startDate: "2021-03",
      endDate: "",
      current: true,
      description:
        "Led redesign of the core dashboard, improving task completion by 28%.\nBuilt and maintained a design system adopted across 6 product teams.\nMentored 3 junior designers and ran weekly critique sessions.",
    },
    {
      id: "w2",
      company: "Bright Path Software",
      position: "Product Designer",
      location: "Remote",
      startDate: "2018-06",
      endDate: "2021-02",
      current: false,
      description:
        "Designed onboarding flows that reduced drop-off by 19%.\nPartnered with PM and engineering to ship a full mobile app redesign.",
    },
  ],
  education: [
    {
      id: "e1",
      institution: "University of Texas at Austin",
      degree: "B.F.A.",
      field: "Design",
      location: "Austin, TX",
      startDate: "2014-08",
      endDate: "2018-05",
      current: false,
      gpa: "3.8",
    },
  ],
  skills: [
    { id: "s1", name: "Figma", level: "Expert" },
    { id: "s2", name: "Design Systems", level: "Expert" },
    { id: "s3", name: "User Research", level: "Advanced" },
    { id: "s4", name: "Prototyping", level: "Advanced" },
    { id: "s5", name: "HTML/CSS", level: "Intermediate" },
  ],
  sectionOrder: ["summary", "experience", "education", "skills"],
};
