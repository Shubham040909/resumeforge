export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  linkedin?: string;
  github?: string;
  jobTitle?: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  location?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  current: boolean;
  gpa?: string;
  location?: string;
}

export interface Skill {
  id: string;
  name: string;
  level?: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  category?: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  workExperience: WorkExperience[];
  education: Education[];
  skills: Skill[];
  summary: string;
}

export type ResumeTemplate =
  | "modern"
  | "classic"
  | "minimal"
  | "creative"
  | "executive"
  | "premium-sidebar"
  | "premium-timeline"
  | "creative-gradient"
  | "crimson-panel"
  | "diagonal-split"
  | "executive-gold"
  | "header-banner"
  | "clean-minimal"
  | "ocean-panel"
  | "swiss"
  | "career-timeline";

export interface ResumeState {
  id?: string;
  title: string;
  template: ResumeTemplate;
  data: ResumeData;
  currentStep: number;
}

export type BuilderStep = "personal" | "experience" | "education" | "skills" | "summary";

export const BUILDER_STEPS: { key: BuilderStep; label: string }[] = [
  { key: "personal", label: "Personal Info" },
  { key: "experience", label: "Work Experience" },
  { key: "education", label: "Education" },
  { key: "skills", label: "Skills" },
  { key: "summary", label: "Summary" },
];

export const DEFAULT_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
    jobTitle: "",
  },
  workExperience: [],
  education: [],
  skills: [],
  summary: "",
};
