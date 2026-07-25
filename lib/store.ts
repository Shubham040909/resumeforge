import { create } from "zustand";
import { ResumeData, ResumeTemplate, SectionKey, DEFAULT_RESUME_DATA } from "@/types/resume";
import { resolveSectionOrder } from "@/lib/utils";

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
  moveSection: (from: number, to: number) => void;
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
      // Older saved resumes predate section reordering — backfill a default order.
      data: { ...resume.data, sectionOrder: resolveSectionOrder(resume.data.sectionOrder) },
      isDirty: false,
    }),
  moveSection: (from, to) =>
    set((state) => {
      const order: SectionKey[] = resolveSectionOrder(state.data.sectionOrder).slice();
      if (from < 0 || from >= order.length || to < 0 || to >= order.length || from === to) {
        return {};
      }
      const [moved] = order.splice(from, 1);
      order.splice(to, 0, moved);
      return { data: { ...state.data, sectionOrder: order }, isDirty: true };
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
