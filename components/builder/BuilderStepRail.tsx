"use client";
import Link from "next/link";
import { FileText, Check } from "lucide-react";
import { BUILDER_STEPS } from "@/types/resume";
import { cn } from "@/lib/utils";

interface Props {
  currentStep: number;
  onStepClick: (step: number) => void;
}

export function BuilderStepRail({ currentStep, onStepClick }: Props) {
  return (
    <aside className="hidden sm:flex w-20 flex-shrink-0 flex-col items-center bg-[#1b2a4a] pt-6 pb-8">
      <Link
        href="/dashboard"
        className="mb-10 flex h-9 w-9 items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
        title="Back to dashboard"
      >
        <FileText size={20} />
      </Link>

      <div className="flex flex-col items-center">
        {BUILDER_STEPS.map((step, idx) => (
          <div key={step.key} className="flex flex-col items-center">
            <button
              onClick={() => onStepClick(idx)}
              title={step.label}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors",
                idx === currentStep
                  ? "bg-white text-[#1b2a4a]"
                  : idx < currentStep
                  ? "bg-amber-400 text-[#1b2a4a]"
                  : "border-2 border-white/30 text-white/50 hover:border-white/60"
              )}
            >
              {idx < currentStep ? <Check size={13} strokeWidth={3} /> : idx + 1}
            </button>
            {idx < BUILDER_STEPS.length - 1 && <div className="h-8 w-px bg-white/25" />}
          </div>
        ))}
      </div>
    </aside>
  );
}
