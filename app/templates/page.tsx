"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/landing/Navbar";
import { Button } from "@/components/ui/button";
import { ResumeThumbnail } from "@/components/builder/ResumeThumbnail";
import { TEMPLATES, TEMPLATE_CATEGORIES, SAMPLE_RESUME_DATA, TemplateCategory } from "@/lib/templates";
import { cn } from "@/lib/utils";
import { ArrowRight, FileText, Sparkles } from "lucide-react";

export default function TemplatesGalleryPage() {
  const router = useRouter();
  const [category, setCategory] = useState<TemplateCategory | "All">("All");

  const filtered = TEMPLATES.filter((t) => category === "All" || t.categories.includes(category));

  // The template travels in the URL (not sessionStorage) so picking a different
  // template after already visiting /builder/new always lands on the right one,
  // even though the route itself doesn't change between clicks.
  const useTemplate = (templateId: (typeof TEMPLATES)[number]["id"]) => {
    router.push(`/builder/new?template=${templateId}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm mb-5">
            <Sparkles size={14} className="text-amber-400" />
            <span>{TEMPLATES.length} professionally designed templates</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Find your perfect resume template</h1>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            Every template is fully customizable — switch anytime, and reorder sections to match your story.
          </p>
        </div>
      </section>

      {/* Filters */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap gap-2 justify-center">
          {(["All", ...TEMPLATE_CATEGORIES] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
                category === c
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((t) => (
            <div
              key={t.id}
              className="group rounded-2xl border border-gray-200 overflow-hidden bg-gray-50 hover:shadow-xl hover:-translate-y-1 hover:border-indigo-200 transition-all"
            >
              <div className="flex justify-center bg-gray-100 py-5">
                <ResumeThumbnail
                  template={t.id}
                  data={SAMPLE_RESUME_DATA}
                  height={280}
                  className="rounded shadow-md ring-1 ring-black/5 bg-white"
                />
              </div>
              <div className="p-4 bg-white">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-gray-900">{t.label}</h3>
                  <div className="flex gap-1">
                    {t.categories.includes("Photo") && (
                      <span className="text-[10px] font-semibold text-indigo-700 bg-indigo-50 rounded-full px-2 py-0.5">Photo</span>
                    )}
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{t.description}</p>
                <Button
                  onClick={() => useTemplate(t.id)}
                  size="sm"
                  className="w-full mt-3 gap-1.5"
                >
                  Use this template
                  <ArrowRight size={14} />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <FileText size={32} className="mx-auto mb-3" />
            No templates in this category yet.
          </div>
        )}
      </main>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-br from-indigo-600 to-purple-700 text-white text-center">
        <h2 className="text-2xl sm:text-3xl font-bold">Not sure which one to pick?</h2>
        <p className="mt-3 text-indigo-200">Start with Modern — you can switch templates anytime without losing your data.</p>
        <Button
          onClick={() => useTemplate("modern")}
          size="lg"
          className="mt-6 bg-white text-indigo-700 hover:bg-indigo-50 shadow-lg gap-2"
        >
          Start building for free
          <ArrowRight size={18} />
        </Button>
      </section>
    </div>
  );
}
