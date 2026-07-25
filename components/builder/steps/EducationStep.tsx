"use client";
import { useResumeStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Education } from "@/types/resume";
import { generateId } from "@/lib/utils";
import { Plus, Trash2, ChevronUp, ChevronDown } from "lucide-react";
import { useState } from "react";

export function EducationStep() {
  const { data, setData } = useResumeStore();
  const educations = data.education;
  const [expanded, setExpanded] = useState<string | null>(educations[0]?.id ?? null);

  const addEducation = () => {
    const newEdu: Education = {
      id: generateId(),
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      current: false,
      gpa: "",
      location: "",
    };
    setData({ education: [...educations, newEdu] });
    setExpanded(newEdu.id);
  };

  const updateEducation = (id: string, field: string, value: string | boolean) => {
    setData({
      education: educations.map((e) =>
        e.id === id ? { ...e, [field]: value } : e
      ),
    });
  };

  const removeEducation = (id: string) => {
    setData({ education: educations.filter((e) => e.id !== id) });
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Education</h2>
        <p className="mt-1 text-sm text-gray-500">List your educational background.</p>
      </div>

      <div className="space-y-3">
        {educations.map((edu) => (
          <div key={edu.id} className="border border-gray-200 rounded-xl overflow-hidden">
            <div
              className="flex items-center justify-between px-4 py-3 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
              onClick={() => setExpanded(expanded === edu.id ? null : edu.id)}
            >
              <div>
                <p className="font-medium text-sm text-gray-900">
                  {edu.degree || "New Degree"}{edu.field ? ` in ${edu.field}` : ""}
                </p>
                <p className="text-xs text-gray-500">{edu.institution || "Institution not set"}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); removeEducation(edu.id); }}
                  className="text-gray-400 hover:text-red-500 p-1 rounded transition-colors"
                >
                  <Trash2 size={15} />
                </button>
                {expanded === edu.id ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
              </div>
            </div>

            {expanded === edu.id && (
              <div className="p-4 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Institution *"
                    placeholder="MIT"
                    value={edu.institution}
                    onChange={(e) => updateEducation(edu.id, "institution", e.target.value)}
                  />
                  <Input
                    label="Location"
                    placeholder="Cambridge, MA"
                    value={edu.location || ""}
                    onChange={(e) => updateEducation(edu.id, "location", e.target.value)}
                  />
                  <Input
                    label="Degree *"
                    placeholder="Bachelor of Science"
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                  />
                  <Input
                    label="Field of Study *"
                    placeholder="Computer Science"
                    value={edu.field}
                    onChange={(e) => updateEducation(edu.id, "field", e.target.value)}
                  />
                  <Input
                    label="Grade (GPA / CGPA / %)"
                    placeholder="8.7 CGPA, 3.8 GPA, or 85%"
                    value={edu.gpa || ""}
                    onChange={(e) => updateEducation(edu.id, "gpa", e.target.value)}
                  />
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">Currently enrolled</label>
                    <div className="flex items-center gap-2 mt-1">
                      <input
                        type="checkbox"
                        id={`current-edu-${edu.id}`}
                        checked={edu.current}
                        onChange={(e) => updateEducation(edu.id, "current", e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 text-indigo-600"
                      />
                      <label htmlFor={`current-edu-${edu.id}`} className="text-sm text-gray-700">Yes, currently enrolled</label>
                    </div>
                  </div>
                  <Input
                    label="Start Date"
                    type="month"
                    value={edu.startDate}
                    onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)}
                  />
                  {!edu.current && (
                    <Input
                      label="End Date"
                      type="month"
                      value={edu.endDate}
                      onChange={(e) => updateEducation(edu.id, "endDate", e.target.value)}
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <Button variant="outline" onClick={addEducation} className="w-full gap-2">
        <Plus size={16} />
        Add Education
      </Button>
    </div>
  );
}
