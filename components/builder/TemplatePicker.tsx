"use client";
import { useResumeStore } from "@/lib/store";
import { ResumeTemplate } from "@/types/resume";
import { cn } from "@/lib/utils";

const TEMPLATES: { id: ResumeTemplate; label: string; colors: string[] }[] = [
  { id: "modern", label: "Modern", colors: ["#4338ca", "#6366f1", "#e0e7ff"] },
  { id: "classic", label: "Classic", colors: ["#1f2937", "#374151", "#f9fafb"] },
  { id: "minimal", label: "Minimal", colors: ["#ffffff", "#6b7280", "#f3f4f6"] },
  { id: "creative", label: "Creative", colors: ["#1e293b", "#f59e0b", "#fef3c7"] },
  { id: "executive", label: "Executive", colors: ["#d97706", "#ffffff", "#92400e"] },
  { id: "premium-sidebar", label: "Sidebar", colors: ["#111827", "#a855f7", "#f5f3ff"] },
  { id: "premium-timeline", label: "Timeline", colors: ["#0f172a", "#059669", "#ecfdf5"] },
  { id: "creative-gradient", label: "Gradient", colors: ["#6d28d9", "#db2777", "#fdf4ff"] },
  { id: "crimson-panel", label: "Crimson Panel", colors: ["#b23b3d", "#ef8687", "#ffffff"] },
  { id: "diagonal-split", label: "Diagonal Split", colors: ["#3b0764", "#8b5cf6", "#ffffff"] },
  { id: "executive-gold", label: "Executive Gold", colors: ["#16222e", "#b48b3c", "#fdfcfa"] },
  { id: "header-banner", label: "Header Banner", colors: ["#0f172a", "#92400e", "#ffffff"] },
  { id: "clean-minimal", label: "Clean", colors: ["#111827", "#0d9488", "#ffffff"] },
  { id: "ocean-panel", label: "Ocean", colors: ["#0c4a5e", "#0f7490", "#ffffff"] },
  { id: "swiss", label: "Swiss", colors: ["#111827", "#e11d48", "#ffffff"] },
  { id: "career-timeline", label: "Career Timeline", colors: ["#1e3a2f", "#b45309", "#f5f4f0"] },
];

export function TemplatePicker() {
  const { template, setTemplate } = useResumeStore();

  return (
    <div className="flex gap-3 overflow-x-auto pb-1">
      {TEMPLATES.map((t) => (
        <button
          key={t.id}
          onClick={() => setTemplate(t.id)}
          className={cn(
            "flex flex-col items-center gap-1.5 flex-shrink-0 rounded-lg p-2 transition-all",
            template === t.id
              ? "ring-2 ring-indigo-600 bg-indigo-50"
              : "hover:bg-gray-50 ring-1 ring-gray-200"
          )}
        >
          {/* Mini template preview */}
          <div className="w-14 h-[72px] rounded overflow-hidden border border-gray-200 relative flex flex-col">
            <div className="h-5 w-full" style={{ background: t.colors[0] }} />
            <div className="flex-1 p-1 space-y-0.5" style={{ background: t.colors[2] }}>
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-0.5 rounded-full"
                  style={{
                    background: t.colors[1],
                    width: `${[85, 70, 90, 75][i]}%`,
                    opacity: 0.5,
                  }}
                />
              ))}
            </div>
          </div>
          <span className="text-xs font-medium text-gray-700">{t.label}</span>
        </button>
      ))}
    </div>
  );
}
