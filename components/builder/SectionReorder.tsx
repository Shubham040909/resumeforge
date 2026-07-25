"use client";
import { useState } from "react";
import { useResumeStore } from "@/lib/store";
import { resolveSectionOrder, cn } from "@/lib/utils";
import { SectionKey } from "@/types/resume";
import { GripVertical } from "lucide-react";

const SECTION_LABELS: Record<SectionKey, string> = {
  summary: "Summary",
  experience: "Work Experience",
  education: "Education",
  skills: "Skills",
};

export function SectionReorder() {
  const { data, moveSection } = useResumeStore();
  const order = resolveSectionOrder(data.sectionOrder);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  return (
    <div>
      <div className="space-y-1.5">
        {order.map((key, index) => (
          <div
            key={key}
            draggable
            onDragStart={() => setDragIndex(index)}
            onDragOver={(e) => {
              e.preventDefault();
              setOverIndex(index);
            }}
            onDragEnd={() => {
              setDragIndex(null);
              setOverIndex(null);
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (dragIndex !== null && dragIndex !== index) moveSection(dragIndex, index);
              setDragIndex(null);
              setOverIndex(null);
            }}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-lg border bg-gray-50 text-sm text-gray-700 cursor-grab active:cursor-grabbing transition-colors select-none",
              dragIndex === index ? "opacity-50 border-indigo-300" : "border-gray-200 hover:border-indigo-200 hover:bg-indigo-50/40",
              overIndex === index && dragIndex !== index ? "border-indigo-400 bg-indigo-50" : ""
            )}
          >
            <GripVertical size={14} className="text-gray-400 flex-shrink-0" />
            {SECTION_LABELS[key]}
          </div>
        ))}
      </div>
      <p className="text-[11px] text-gray-400 mt-1.5">Drag to reorder how sections appear on your resume.</p>
    </div>
  );
}
