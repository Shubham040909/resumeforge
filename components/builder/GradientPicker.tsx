"use client";
import { useResumeStore } from "@/lib/store";
import { GRADIENT_PRESETS, GradientOption } from "@/lib/accentColors";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

function sameGradient(a: { from: string; to: string } | undefined, b: GradientOption) {
  return !!a && a.from === b.from && a.to === b.to;
}

export function GradientPicker() {
  const { data, setData } = useResumeStore();

  return (
    <div className="flex flex-wrap gap-2">
      {GRADIENT_PRESETS.map((g) => {
        const active = sameGradient(data.accentGradient, g);
        return (
          <button
            key={g.name}
            type="button"
            title={g.name}
            onClick={() => setData({ accentGradient: active ? undefined : { from: g.from, to: g.to } })}
            className={cn(
              "w-6 h-6 rounded-full flex items-center justify-center ring-offset-2 transition-shadow",
              active ? "ring-2 ring-gray-900" : "hover:ring-2 hover:ring-gray-300"
            )}
            style={{ background: `linear-gradient(135deg, ${g.from}, ${g.to})` }}
          >
            {active && <Check size={12} className="text-white drop-shadow" />}
          </button>
        );
      })}
    </div>
  );
}
