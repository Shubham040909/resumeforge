"use client";
import { useResumeStore } from "@/lib/store";
import { ModernTemplate } from "./templates/ModernTemplate";
import { ClassicTemplate } from "./templates/ClassicTemplate";
import { MinimalTemplate } from "./templates/MinimalTemplate";
import { CreativeTemplate } from "./templates/CreativeTemplate";
import { ExecutiveTemplate } from "./templates/ExecutiveTemplate";
import { PremiumSidebarTemplate } from "./templates/PremiumSidebarTemplate";
import { PremiumTimelineTemplate } from "./templates/PremiumTimelineTemplate";
import { CreativeGradientTemplate } from "./templates/CreativeGradientTemplate";
import { CrimsonPanelTemplate } from "./templates/CrimsonPanelTemplate";
import { DiagonalSplitTemplate } from "./templates/DiagonalSplitTemplate";
import { ExecutiveGoldTemplate } from "./templates/ExecutiveGoldTemplate";
import { HeaderBannerTemplate } from "./templates/HeaderBannerTemplate";
import { CleanMinimalTemplate } from "./templates/CleanMinimalTemplate";
import { OceanPanelTemplate } from "./templates/OceanPanelTemplate";
import { SwissTemplate } from "./templates/SwissTemplate";
import { CareerTimelineTemplate } from "./templates/CareerTimelineTemplate";
import { PhotoModernTemplate } from "./templates/PhotoModernTemplate";
import { PhotoExecutiveTemplate } from "./templates/PhotoExecutiveTemplate";
import { PreviewWatermark } from "./PreviewWatermark";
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
          className="relative w-[816px] min-h-[1056px] shadow-2xl mx-auto overflow-hidden"
          style={{ background: "white" }}
        >
          <TemplateRenderer template={template} data={data} />
          <PreviewWatermark />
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
    case "premium-sidebar":
      return <PremiumSidebarTemplate data={data} />;
    case "premium-timeline":
      return <PremiumTimelineTemplate data={data} />;
    case "creative-gradient":
      return <CreativeGradientTemplate data={data} />;
    case "crimson-panel":
      return <CrimsonPanelTemplate data={data} />;
    case "diagonal-split":
      return <DiagonalSplitTemplate data={data} />;
    case "executive-gold":
      return <ExecutiveGoldTemplate data={data} />;
    case "header-banner":
      return <HeaderBannerTemplate data={data} />;
    case "clean-minimal":
      return <CleanMinimalTemplate data={data} />;
    case "ocean-panel":
      return <OceanPanelTemplate data={data} />;
    case "swiss":
      return <SwissTemplate data={data} />;
    case "career-timeline":
      return <CareerTimelineTemplate data={data} />;
    case "photo-modern":
      return <PhotoModernTemplate data={data} />;
    case "photo-executive":
      return <PhotoExecutiveTemplate data={data} />;
    default:
      return <ModernTemplate data={data} />;
  }
}
