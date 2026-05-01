"use client";
import { useResumeStore } from "@/lib/store";
import { ModernTemplate } from "./templates/ModernTemplate";
import { ClassicTemplate } from "./templates/ClassicTemplate";
import { MinimalTemplate } from "./templates/MinimalTemplate";
import { CreativeTemplate } from "./templates/CreativeTemplate";
import { ExecutiveTemplate } from "./templates/ExecutiveTemplate";
import { ResumeTemplate, ResumeData } from "@/types/resume";

interface Props {
  previewId?: string;
  scale?: number;
}

export function ResumePreview({ previewId = "resume-preview", scale = 0.6 }: Props) {
  const { data, template } = useResumeStore();

  return (
    <div className="relative w-full">
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "top center",
          width: `${100 / scale}%`,
          marginLeft: `-${(100 / scale - 100) / 2}%`,
        }}
      >
        <div
          id={previewId}
          className="w-[816px] min-h-[1056px] shadow-2xl mx-auto"
          style={{ background: "white" }}
        >
          <TemplateRenderer template={template} data={data} />
        </div>
      </div>
    </div>
  );
}

export function TemplateRenderer({ template, data }: { template: ResumeTemplate; data: ResumeData }) {
  switch (template) {
    case "modern":
      return <ModernTemplate data={data} />;
    case "classic":
      return <ClassicTemplate data={data} />;
    case "minimal":
      return <MinimalTemplate data={data} />;
    case "creative":
      return <CreativeTemplate data={data} />;
    case "executive":
      return <ExecutiveTemplate data={data} />;
    default:
      return <ModernTemplate data={data} />;
  }
}
