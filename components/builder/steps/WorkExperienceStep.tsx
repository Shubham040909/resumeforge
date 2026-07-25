"use client";
import { useResumeStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { WorkExperience } from "@/types/resume";
import { generateId } from "@/lib/utils";
import { Plus, Trash2, ChevronUp, ChevronDown } from "lucide-react";
import { useState } from "react";

export function WorkExperienceStep() {
  const { data, setData } = useResumeStore();
  const experiences = data.workExperience;
  const [expanded, setExpanded] = useState<string | null>(experiences[0]?.id ?? null);

  const addExperience = () => {
    const newExp: WorkExperience = {
      id: generateId(),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
      location: "",
    };
    const updated = [...experiences, newExp];
    setData({ workExperience: updated });
    setExpanded(newExp.id);
  };

  const updateExperience = (id: string, field: string, value: string | boolean) => {
    setData({
      workExperience: experiences.map((e) =>
        e.id === id ? { ...e, [field]: value } : e
      ),
    });
  };

  const removeExperience = (id: string) => {
    setData({ workExperience: experiences.filter((e) => e.id !== id) });
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Work Experience</h2>
        <p className="mt-1 text-sm text-gray-500">Add your most recent jobs first.</p>
      </div>

      <div className="space-y-3">
        {experiences.map((exp, idx) => (
          <div key={exp.id} className="border border-gray-200 rounded-xl overflow-hidden">
            <div
              className="flex items-center justify-between px-4 py-3 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
              onClick={() => setExpanded(expanded === exp.id ? null : exp.id)}
            >
              <div>
                <p className="font-medium text-sm text-gray-900">
                  {exp.position || "New Position"}
                  {exp.company ? ` at ${exp.company}` : ""}
                </p>
                <p className="text-xs text-gray-500">
                  {exp.startDate ? `${exp.startDate.slice(0, 7)}` : "Start date not set"}
                  {" – "}
                  {exp.current ? "Present" : exp.endDate ? exp.endDate.slice(0, 7) : "End date not set"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); removeExperience(exp.id); }}
                  className="text-gray-400 hover:text-red-500 p-1 rounded transition-colors"
                >
                  <Trash2 size={15} />
                </button>
                {expanded === exp.id ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
              </div>
            </div>

            {expanded === exp.id && (
              <div className="p-4 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Job Title *"
                    placeholder="Software Engineer"
                    value={exp.position}
                    onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                  />
                  <Input
                    label="Company *"
                    placeholder="Acme Inc."
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                  />
                  <Input
                    label="Location"
                    placeholder="Bengaluru, Karnataka"
                    value={exp.location || ""}
                    onChange={(e) => updateExperience(exp.id, "location", e.target.value)}
                  />
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">Currently working here</label>
                    <div className="flex items-center gap-2 mt-1">
                      <input
                        type="checkbox"
                        id={`current-${exp.id}`}
                        checked={exp.current}
                        onChange={(e) => updateExperience(exp.id, "current", e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 text-indigo-600"
                      />
                      <label htmlFor={`current-${exp.id}`} className="text-sm text-gray-700">Yes, I currently work here</label>
                    </div>
                  </div>
                  <Input
                    label="Start Date"
                    type="month"
                    value={exp.startDate}
                    onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                  />
                  {!exp.current && (
                    <Input
                      label="End Date"
                      type="month"
                      value={exp.endDate}
                      onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                    />
                  )}
                </div>
                <Textarea
                  label="Description"
                  placeholder="• Developed and maintained web applications using React and Node.js&#10;• Led a team of 3 engineers to deliver features on schedule&#10;• Reduced page load time by 40% through performance optimizations"
                  value={exp.description}
                  rows={5}
                  onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                  hint="Use bullet points (•) to list key achievements and responsibilities."
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <Button variant="outline" onClick={addExperience} className="w-full gap-2">
        <Plus size={16} />
        Add Work Experience
      </Button>
    </div>
  );
}
