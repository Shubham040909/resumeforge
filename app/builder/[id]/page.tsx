"use client";
import { useEffect, useState, use } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useResumeStore } from "@/lib/store";
import { BUILDER_STEPS, DEFAULT_RESUME_DATA, ResumeTemplate } from "@/types/resume";
import { BuilderStepRail } from "@/components/builder/BuilderStepRail";
import { ResumeMiniPreview } from "@/components/builder/ResumeMiniPreview";
import { TemplateModal } from "@/components/builder/TemplateModal";
import { CustomizeModal } from "@/components/builder/CustomizeModal";
import { PDFExport } from "@/components/builder/PDFExport";
import { PersonalInfoStep } from "@/components/builder/steps/PersonalInfoStep";
import { WorkExperienceStep } from "@/components/builder/steps/WorkExperienceStep";
import { EducationStep } from "@/components/builder/steps/EducationStep";
import { SkillsStep } from "@/components/builder/steps/SkillsStep";
import { SummaryStep } from "@/components/builder/steps/SummaryStep";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Save, FileText, Pencil, CheckCircle2, SlidersHorizontal } from "lucide-react";

const STEPS = [PersonalInfoStep, WorkExperienceStep, EducationStep, SkillsStep, SummaryStep];

const STEP_HEADLINES = [
  "Let's start with your header",
  "Now, let's add your work experience",
  "Tell us about your education",
  "What skills make you stand out?",
  "Wrap it up with a strong summary",
];

const STEP_SUBTEXT = [
  "Include your full name and multiple ways for employers to reach you.",
  "Start with your most recent job and work backward.",
  "Add your most recent degree or certification first.",
  "Add the technical and soft skills employers are looking for.",
  "A short, compelling overview of who you are professionally.",
];

export default function BuilderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const isNew = id === "new";
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateFromQuery = searchParams.get("template") as ResumeTemplate | null;
  const store = useResumeStore();
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved" | "error">("idle");
  const [initialLoading, setInitialLoading] = useState(!isNew);
  const [templateModalOpen, setTemplateModalOpen] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);

  useEffect(() => {
    if (isNew) {
      const draft = sessionStorage.getItem("resumeforge-draft");
      if (draft) {
        sessionStorage.removeItem("resumeforge-draft");
        const { title, template, data } = JSON.parse(draft);
        store.setFullResume({ id: undefined, title, template, data });
      } else if (templateFromQuery) {
        store.setFullResume({ id: undefined, title: "My Resume", template: templateFromQuery, data: DEFAULT_RESUME_DATA });
      } else {
        store.reset();
      }
      return;
    }
    if (status === "authenticated") {
      fetch(`/api/resumes/${id}`)
        .then((r) => r.json())
        .then((data) => {
          if (data.id) {
            store.setFullResume({
              id: data.id,
              title: data.title,
              template: data.template,
              data: data.data,
            });
          }
          setInitialLoading(false);
        })
        .catch(() => setInitialLoading(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, status, templateFromQuery]);

  const CurrentStep = STEPS[store.currentStep];
  const isLastStep = store.currentStep === BUILDER_STEPS.length - 1;

  const saveResume = async () => {
    if (!session?.user) {
      router.push("/signup");
      return;
    }
    setSaving(true);
    try {
      const payload = { title: store.title, template: store.template, data: store.data };
      let savedId = store.id;

      if (!store.id) {
        const res = await fetch("/api/resumes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const saved = await res.json();
        savedId = saved.id;
        store.setId(saved.id);
        router.replace(`/builder/${saved.id}`);
      } else {
        await fetch(`/api/resumes/${store.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 3000);
    } catch {
      setSaveStatus("error");
      setTimeout(() => setSaveStatus("idle"), 3000);
    } finally {
      setSaving(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-indigo-50">
        <div className="animate-spin w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-white">
      <BuilderStepRail currentStep={store.currentStep} onStepClick={store.setCurrentStep} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="flex items-center justify-between px-5 sm:px-10 py-4 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg p-1.5 flex-shrink-0 shadow-sm shadow-indigo-200 sm:hidden">
              <FileText size={14} className="text-white" />
            </div>
            <div className="relative min-w-0 group">
              <input
                value={store.title}
                onChange={(e) => store.setTitle(e.target.value)}
                className="text-sm font-semibold text-gray-900 bg-transparent border-none focus:outline-none focus:ring-1 focus:ring-indigo-300 rounded px-1.5 py-0.5 min-w-0 w-40 sm:w-56"
              />
              <Pencil size={10} className="absolute right-1 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none group-focus-within:hidden" />
            </div>
            <span className="text-xs text-gray-400 whitespace-nowrap">
              Step {store.currentStep + 1} of {BUILDER_STEPS.length}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {saveStatus === "saved" && (
              <span className="hidden sm:flex items-center gap-1 text-xs text-emerald-600 font-medium">
                <CheckCircle2 size={13} /> Saved
              </span>
            )}
            {saveStatus === "error" && (
              <span className="text-xs text-red-600 font-medium">Save failed</span>
            )}
            <Button variant="outline" size="sm" onClick={saveResume} loading={saving} className="gap-1.5">
              <Save size={14} />
              <span className="hidden sm:inline">Save</span>
            </Button>
            <PDFExport filename={store.title || "resume"} />
          </div>
        </header>

        {/* Main content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-10 py-8 sm:py-10">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10">
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 tracking-tight">
                {STEP_HEADLINES[store.currentStep]}
              </h1>
              <p className="mt-2 text-gray-500">{STEP_SUBTEXT[store.currentStep]}</p>

              <div className="mt-7 bg-gray-50 rounded-2xl p-5 sm:p-8">
                <CurrentStep />
              </div>
            </div>

            <div className="lg:pt-[52px]">
              <ResumeMiniPreview />
              <div className="mt-4 flex items-center justify-center gap-4 text-sm">
                <button
                  onClick={() => setTemplateModalOpen(true)}
                  className="text-indigo-600 font-medium hover:underline"
                >
                  Change template
                </button>
                <span className="text-gray-300">·</span>
                <button
                  onClick={() => setCustomizeOpen(true)}
                  className="inline-flex items-center gap-1 text-indigo-600 font-medium hover:underline"
                >
                  <SlidersHorizontal size={12} /> Customize
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom nav */}
        <div className="flex-shrink-0 flex items-center justify-between px-5 sm:px-10 py-4 border-t border-gray-100">
          <button
            onClick={() => store.setCurrentStep(Math.max(0, store.currentStep - 1))}
            disabled={store.currentStep === 0}
            className="inline-flex items-center gap-1.5 text-indigo-600 font-semibold hover:text-indigo-700 disabled:opacity-30 disabled:pointer-events-none"
          >
            <ChevronLeft size={18} />
            Back
          </button>

          {isLastStep ? (
            <Button onClick={saveResume} loading={saving} size="lg" className="rounded-full px-8 gap-2">
              <Save size={16} />
              Save & Finish
            </Button>
          ) : (
            <Button
              onClick={() => store.setCurrentStep(store.currentStep + 1)}
              size="lg"
              className="rounded-full px-8 gap-2"
            >
              Continue
              <ChevronRight size={16} />
            </Button>
          )}
        </div>
      </div>

      <TemplateModal open={templateModalOpen} onClose={() => setTemplateModalOpen(false)} />
      <CustomizeModal open={customizeOpen} onClose={() => setCustomizeOpen(false)} />
    </div>
  );
}
