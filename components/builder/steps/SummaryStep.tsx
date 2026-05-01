"use client";
import { useResumeStore } from "@/lib/store";
import { Textarea } from "@/components/ui/textarea";

export function SummaryStep() {
  const { data, setData } = useResumeStore();

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Professional Summary</h2>
        <p className="mt-1 text-sm text-gray-500">
          Write a compelling 3–4 sentence summary that highlights your key strengths.
        </p>
      </div>

      <Textarea
        label="Professional Summary"
        placeholder="Experienced software engineer with 5+ years building scalable web applications. Passionate about clean code and developer experience. Led teams delivering high-impact products used by millions of users."
        value={data.summary}
        rows={8}
        onChange={(e) => setData({ summary: e.target.value })}
        hint="A good summary is 3–4 sentences and highlights your key strengths, years of experience, and what makes you valuable."
      />

      <div className="rounded-lg bg-indigo-50 border border-indigo-100 p-4">
        <p className="text-sm font-semibold text-indigo-800 mb-2">Tips for a great summary:</p>
        <ul className="text-xs text-indigo-700 space-y-1 list-disc list-inside">
          <li>Start with your job title and years of experience</li>
          <li>Highlight 2–3 key skills or accomplishments</li>
          <li>Mention your career goal or the value you bring</li>
          <li>Keep it concise — 3 to 4 sentences maximum</li>
        </ul>
      </div>
    </div>
  );
}
