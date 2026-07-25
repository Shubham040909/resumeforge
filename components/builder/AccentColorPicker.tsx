"use client";
import { useResumeStore } from "@/lib/store";
import { ACCENT_COLORS } from "@/lib/accentColors";
import { Check, Pipette } from "lucide-react";
import { cn } from "@/lib/utils";

export function AccentColorPicker() {
  const { data, setData } = useResumeStore();
  const selected = !data.accentGradient ? data.accentColor : undefined;
  const isCustom = !!selected && !ACCENT_COLORS.some((c) => c.value === selected);

  const pickSolid = (value: string | undefined) => {
    setData({ accentColor: value, accentGradient: undefined });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {ACCENT_COLORS.map((c) => (
        <button
          key={c.value}
          type="button"
          title={c.name}
          onClick={() => pickSolid(selected === c.value ? undefined : c.value)}
          className={cn(
            "w-6 h-6 rounded-full flex items-center justify-center ring-offset-2 transition-shadow",
            selected === c.value ? "ring-2 ring-gray-900" : "hover:ring-2 hover:ring-gray-300"
          )}
          style={{ background: c.value }}
        >
          {selected === c.value && <Check size={12} className="text-white" />}
        </button>
      ))}

      <label
        title="Custom color"
        className={cn(
          "relative w-6 h-6 rounded-full flex items-center justify-center ring-offset-2 cursor-pointer transition-shadow overflow-hidden",
          isCustom ? "ring-2 ring-gray-900" : "ring-1 ring-gray-300 hover:ring-2 hover:ring-gray-400"
        )}
        style={{ background: isCustom ? selected : "conic-gradient(red, yellow, lime, cyan, blue, magenta, red)" }}
      >
        {isCustom ? (
          <Check size={12} className="text-white" />
        ) : (
          <Pipette size={11} className="text-white drop-shadow" />
        )}
        <input
          type="color"
          value={isCustom ? selected : "#4f46e5"}
          onChange={(e) => pickSolid(e.target.value)}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
      </label>
    </div>
  );
}
