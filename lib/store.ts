import { create } from "zustand";
import { ResumeData, ResumeTemplate, DEFAULT_RESUME_DATA } from "@/types/resume";

interface ResumeStore {
  id?: string;
  title: string;
  template: ResumeTemplate;
  data: ResumeData;
  currentStep: number;
  isDirty: boolean;

  setId: (id: string) => void;
  setTitle: (title: string) => void;
  setTemplate: (template: ResumeTemplate) => void;
  setData: (data: Partial<ResumeData>) => void;
  setCurrentStep: (step: number) => void;
  setFullResume: (resume: { id?: string; title: string; template: ResumeTemplate; data: ResumeData }) => void;
  reset: () => void;
}

export const useResumeStore = create<ResumeStore>((set) => ({
  id: undefined,
  title: "My Resume",
  template: "modern",
  data: DEFAULT_RESUME_DATA,
  currentStep: 0,
  isDirty: false,

  setId: (id) => set({ id }),
  setTitle: (title) => set({ title, isDirty: true }),
  setTemplate: (template) => set({ template, isDirty: true }),
  setData: (partial) =>
    set((state) => ({
      data: { ...state.data, ...partial },
      isDirty: true,
    })),
  setCurrentStep: (currentStep) => set({ currentStep }),
  setFullResume: (resume) =>
    set({
      id: resume.id,
      title: resume.title,
      template: resume.template,
      data: resume.data,
      isDirty: false,
    }),
  reset: () =>
    set({
      id: undefined,
      title: "My Resume",
      template: "modern",
      data: DEFAULT_RESUME_DATA,
      currentStep: 0,
      isDirty: false,
    }),
}));
