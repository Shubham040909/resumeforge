"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ZoomIn, X } from "lucide-react";
import { useResumeStore } from "@/lib/store";
import { TemplateRenderer } from "@/components/builder/ResumePreview";
import { PreviewWatermark } from "@/components/builder/PreviewWatermark";

const PAGE_WIDTH = 816;
const PAGE_HEIGHT = 1056;

function ScaledPage({ scale }: { scale: number }) {
  const { template, data } = useResumeStore();
  return (
    <div
      style={{ width: PAGE_WIDTH * scale, height: PAGE_HEIGHT * scale, overflow: "hidden", position: "relative" }}
    >
      <div
        style={{
          width: PAGE_WIDTH,
          height: PAGE_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          background: "white",
          position: "relative",
        }}
      >
        <TemplateRenderer template={template} data={data} />
        <PreviewWatermark />
      </div>
    </div>
  );
}

export function ResumeMiniPreview() {
  const [zoomed, setZoomed] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="w-full">
      <div className="relative rounded-xl border border-gray-200 bg-white shadow-sm mx-auto" style={{ width: PAGE_WIDTH * 0.28 }}>
        <ScaledPage scale={0.28} />
        <button
          onClick={() => setZoomed(true)}
          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-amber-400 text-[#1b2a4a] shadow-md hover:bg-amber-300 transition-colors"
          title="Zoom in"
        >
          <ZoomIn size={17} />
        </button>
      </div>

      {mounted && zoomed &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6 overflow-auto"
            onClick={() => setZoomed(false)}
          >
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setZoomed(false)}
                className="absolute -top-3 -right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-md hover:text-gray-900"
              >
                <X size={16} />
              </button>
              <div className="rounded-lg overflow-hidden shadow-2xl">
                <ScaledPage scale={0.7} />
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
