"use client";
import { useResumeStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skill } from "@/types/resume";
import { generateId } from "@/lib/utils";
import { Plus, Trash2, Sparkles, Loader2 } from "lucide-react";
import { useState } from "react";

const SKILL_LEVELS = ["Beginner", "Intermediate", "Advanced", "Expert"] as const;

export function SkillsStep() {
  const { data, setData } = useResumeStore();
  const skills = data.skills;
  const [newSkill, setNewSkill] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  const addSkill = () => {
    if (!newSkill.trim()) return;
    const skill: Skill = {
      id: generateId(),
      name: newSkill.trim(),
      level: "Intermediate",
    };
    setData({ skills: [...skills, skill] });
    setNewSkill("");
  };

  const updateSkill = (id: string, field: string, value: string) => {
    setData({
      skills: skills.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    });
  };

  const removeSkill = (id: string) => {
    setData({ skills: skills.filter((s) => s.id !== id) });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") { e.preventDefault(); addSkill(); }
  };

  const getSuggestions = async () => {
    setAiLoading(true);
    setAiError("");
    try {
      const res = await fetch("/api/ai/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobTitle: data.personalInfo.jobTitle,
          experience: data.workExperience.map((e) => ({
            position: e.position,
            description: e.description,
          })),
          currentSkills: skills.map((s) => s.name),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      const { suggestions } = await res.json();
      const existing = new Set(skills.map((s) => s.name.toLowerCase()));
      const newSkills: Skill[] = suggestions
        .filter((s: string) => !existing.has(s.toLowerCase()))
        .map((name: string) => ({ id: generateId(), name, level: "Intermediate" as const }));
      setData({ skills: [...skills, ...newSkills] });
    } catch {
      setAiError("Failed to get suggestions. Please try again.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Skills</h2>
        <p className="mt-1 text-sm text-gray-500">Add your technical and soft skills.</p>
      </div>

      {/* Add skill input */}
      <div className="flex gap-2">
        <Input
          placeholder="e.g. React, Python, Project Management"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1"
        />
        <Button onClick={addSkill} size="md" className="flex-shrink-0 gap-1.5">
          <Plus size={16} />
          Add
        </Button>
      </div>

      {/* AI suggestion */}
      <div className="flex items-center gap-3">
        <Button
          variant="secondary"
          size="sm"
          onClick={getSuggestions}
          loading={aiLoading}
          className="gap-2"
        >
          {!aiLoading && <Sparkles size={14} />}
          AI Suggest Skills
        </Button>
        {aiError && <p className="text-xs text-red-600">{aiError}</p>}
      </div>

      {/* Skills list */}
      {skills.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-700">Your skills ({skills.length})</p>
          <div className="space-y-2">
            {skills.map((skill) => (
              <div key={skill.id} className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-lg">
                <span className="flex-1 text-sm font-medium text-gray-800">{skill.name}</span>
                <select
                  value={skill.level || "Intermediate"}
                  onChange={(e) => updateSkill(skill.id, "level", e.target.value)}
                  className="text-xs border border-gray-200 rounded-md px-2 py-1 bg-white text-gray-600 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {SKILL_LEVELS.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
                <button
                  onClick={() => removeSkill(skill.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-1"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {skills.length === 0 && (
        <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-xl">
          <p className="text-sm text-gray-500">No skills added yet. Type a skill above or use AI suggestions.</p>
        </div>
      )}
    </div>
  );
}
