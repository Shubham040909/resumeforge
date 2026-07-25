"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, Palette, ListOrdered, Type, Blend } from "lucide-react";
import { AccentColorPicker } from "@/components/builder/AccentColorPicker";
import { GradientPicker } from "@/components/builder/GradientPicker";
import { FontPicker } from "@/components/builder/FontPicker";
import { SectionReorder } from "@/components/builder/SectionReorder";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function CustomizeModal({ open, onClose }: Props) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!open || !mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-gray-900">Customize</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>

        <div className="mb-6">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2.5">
            <Palette size={13} className="text-indigo-500" /> Accent color
          </p>
          <AccentColorPicker />
          <p className="mt-1.5 text-[11px] text-gray-400">Pick a solid color, or use your own with the color wheel.</p>
        </div>

        <div className="mb-6">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2.5">
            <Blend size={13} className="text-indigo-500" /> Gradient
          </p>
          <GradientPicker />
          <p className="mt-1.5 text-[11px] text-gray-400">Applies to templates with a color panel or header — overrides the solid accent color there.</p>
        </div>

        <div className="mb-6">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2.5">
            <Type size={13} className="text-indigo-500" /> Font
          </p>
          <FontPicker />
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2.5">
            <ListOrdered size={13} className="text-indigo-500" /> Section order
          </p>
          <SectionReorder />
        </div>
      </div>
    </div>,
    document.body
  );
}
