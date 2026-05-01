"use client";
import { cn } from "@/lib/utils";
import { BUILDER_STEPS } from "@/types/resume";
import { Check } from "lucide-react";

interface Props {
  currentStep: number;
  onStepClick: (step: number) => void;
}

export function BuilderStepper({ currentStep, onStepClick }: Props) {
  return (
    <div className="flex items-center gap-1 overflow-x-auto">
      {BUILDER_STEPS.map((step, idx) => (
        <div key={step.key} className="flex items-center">
          <button
            onClick={() => onStepClick(idx)}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
              idx === currentStep
                ? "bg-indigo-600 text-white shadow-sm"
                : idx < currentStep
                ? "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            )}
          >
            <span
              className={cn(
                "flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold",
                idx === currentStep
                  ? "bg-white text-indigo-600"
                  : idx < currentStep
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-200 text-gray-500"
              )}
            >
              {idx < currentStep ? <Check size={11} /> : idx + 1}
            </span>
            <span className="hidden sm:block">{step.label}</span>
          </button>
          {idx < BUILDER_STEPS.length - 1 && (
            <div
              className={cn(
                "h-0.5 w-4 mx-1",
                idx < currentStep ? "bg-indigo-300" : "bg-gray-200"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
