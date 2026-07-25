"use client";
import { useResumeStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { TEMPLATES, SAMPLE_RESUME_DATA } from "@/lib/templates";
import { ResumeThumbnail } from "@/components/builder/ResumeThumbnail";
import { Check } from "lucide-react";

export function TemplatePicker() {
  const { template, setTemplate } = useResumeStore();

  return (
    <div className="flex gap-2.5 overflow-x-auto pb-1">
      {TEMPLATES.map((t) => (
        <button
          key={t.id}
          onClick={() => setTemplate(t.id)}
          title={t.description}
          className={cn(
            "relative flex flex-col items-center gap-1.5 flex-shrink-0 rounded-lg p-1.5 transition-all",
            template === t.id
              ? "ring-2 ring-indigo-600 bg-indigo-50"
              : "hover:bg-gray-50 ring-1 ring-gray-200"
          )}
        >
          {template === t.id && (
            <span className="absolute -top-1.5 -right-1.5 z-10 bg-indigo-600 text-white rounded-full w-4 h-4 flex items-center justify-center shadow-sm">
              <Check size={10} strokeWidth={3} />
            </span>
          )}
          <ResumeThumbnail
            template={t.id}
            data={SAMPLE_RESUME_DATA}
            height={78}
            className="rounded border border-gray-200 bg-white"
          />
          <span className="text-[11px] font-medium text-gray-700 max-w-[70px] truncate">{t.label}</span>
        </button>
      ))}
    </div>
  );
}
