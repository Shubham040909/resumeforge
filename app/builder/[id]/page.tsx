"use client";
import { useEffect, useState, use } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useResumeStore } from "@/lib/store";
import { BUILDER_STEPS, DEFAULT_RESUME_DATA } from "@/types/resume";
import { BuilderStepper } from "@/components/builder/BuilderStepper";
import { ResumePreview } from "@/components/builder/ResumePreview";
import { TemplatePicker } from "@/components/builder/TemplatePicker";
import { PDFExport } from "@/components/builder/PDFExport";
import { PersonalInfoStep } from "@/components/builder/steps/PersonalInfoStep";
import { WorkExperienceStep } from "@/components/builder/steps/WorkExperienceStep";
import { EducationStep } from "@/components/builder/steps/EducationStep";
import { SkillsStep } from "@/components/builder/steps/SkillsStep";
import { SummaryStep } from "@/components/builder/steps/SummaryStep";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronLeft, ChevronRight, Save, Eye, EyeOff, FileText } from "lucide-react";
import Link from "next/link";

const STEPS = [PersonalInfoStep, WorkExperienceStep, EducationStep, SkillsStep, SummaryStep];

export default function BuilderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const isNew = id === "new";
  const { data: session, status } = useSession();
  const router = useRouter();
  const store = useResumeStore();
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved" | "error">("idle");
  const [previewVisible, setPreviewVisible] = useState(true);
  const [initialLoading, setInitialLoading] = useState(!isNew);

  useEffect(() => {
    if (isNew) {
      const draft = sessionStorage.getItem("resumeforge-draft");
      if (draft) {
        sessionStorage.removeItem("resumeforge-draft");
        const { title, template, data } = JSON.parse(draft);
        store.setFullResume({ id: undefined, title, template, data });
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
  }, [id, status]);

  const CurrentStep = STEPS[store.currentStep];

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
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3 gap-3">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 transition-colors">
              <ChevronLeft size={20} />
            </Link>
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 rounded p-1">
                <FileText size={14} className="text-white" />
              </div>
              <input
                value={store.title}
                onChange={(e) => store.setTitle(e.target.value)}
                className="text-sm font-semibold text-gray-900 bg-transparent border-none focus:outline-none focus:ring-1 focus:ring-indigo-300 rounded px-1"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPreviewVisible(!previewVisible)}
              className="text-gray-500 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition-colors lg:hidden"
            >
              {previewVisible ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {saveStatus === "saved" && (
              <span className="text-xs text-green-600 font-medium">Saved!</span>
            )}
            {saveStatus === "error" && (
              <span className="text-xs text-red-600 font-medium">Save failed</span>
            )}
            <Button variant="outline" size="sm" onClick={saveResume} loading={saving} className="gap-1.5">
              <Save size={14} />
              Save
            </Button>
            <PDFExport filename={store.title || "resume"} />
          </div>
        </div>

        {/* Stepper */}
        <div className="px-4 pb-3">
          <BuilderStepper
            currentStep={store.currentStep}
            onStepClick={store.setCurrentStep}
          />
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Form panel */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-2xl mx-auto px-4 py-8">
            <CurrentStep />

            {/* Navigation */}
            <div className="flex justify-between mt-10 pt-6 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={() => store.setCurrentStep(Math.max(0, store.currentStep - 1))}
                disabled={store.currentStep === 0}
                className="gap-2"
              >
                <ChevronLeft size={16} />
                Previous
              </Button>

              {store.currentStep < BUILDER_STEPS.length - 1 ? (
                <Button
                  onClick={() => store.setCurrentStep(store.currentStep + 1)}
                  className="gap-2"
                >
                  Next
                  <ChevronRight size={16} />
                </Button>
              ) : (
                <Button onClick={saveResume} loading={saving} className="gap-2">
                  <Save size={16} />
                  Save & Finish
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Preview panel */}
        <div className={`${previewVisible ? "flex" : "hidden"} lg:flex w-[45%] xl:w-1/2 flex-col bg-gray-200 border-l border-gray-300 overflow-y-auto`}>
          <div className="sticky top-0 bg-gray-200 border-b border-gray-300 px-4 py-3 z-10">
            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Template</p>
            <TemplatePicker />
          </div>
          <div className="flex-1 p-4 overflow-y-auto">
            <ResumePreview scale={0.55} />
          </div>
        </div>
      </div>
    </div>
  );
}
