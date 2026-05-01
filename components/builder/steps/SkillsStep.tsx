"use client";
import { useResumeStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skill } from "@/types/resume";
import { generateId } from "@/lib/utils";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";

const SKILL_LEVELS = ["Beginner", "Intermediate", "Advanced", "Expert"] as const;

const SUGGESTED_SKILLS = [
  "JavaScript", "TypeScript", "React", "Node.js", "Python",
  "SQL", "Git", "Docker", "AWS", "Communication",
  "Project Management", "Problem Solving", "Team Leadership",
];

export function SkillsStep() {
  const { data, setData } = useResumeStore();
  const skills = data.skills;
  const [newSkill, setNewSkill] = useState("");

  const addSkill = (name?: string) => {
    const skillName = (name || newSkill).trim();
    if (!skillName) return;
    if (skills.some((s) => s.name.toLowerCase() === skillName.toLowerCase())) return;
    const skill: Skill = { id: generateId(), name: skillName, level: "Intermediate" };
    setData({ skills: [...skills, skill] });
    if (!name) setNewSkill("");
  };

  const updateSkill = (id: string, field: string, value: string) => {
    setData({ skills: skills.map((s) => (s.id === id ? { ...s, [field]: value } : s)) });
  };

  const removeSkill = (id: string) => {
    setData({ skills: skills.filter((s) => s.id !== id) });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") { e.preventDefault(); addSkill(); }
  };

  const unusedSuggestions = SUGGESTED_SKILLS.filter(
    (s) => !skills.some((sk) => sk.name.toLowerCase() === s.toLowerCase())
  );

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
        <Button onClick={() => addSkill()} size="md" className="flex-shrink-0 gap-1.5">
          <Plus size={16} />
          Add
        </Button>
      </div>

      {/* Quick-add suggestions */}
      {unusedSuggestions.length > 0 && (
        <div>
          <p className="text-xs font-medium text-gray-500 mb-2">Quick add:</p>
          <div className="flex flex-wrap gap-2">
            {unusedSuggestions.slice(0, 8).map((s) => (
              <button
                key={s}
                onClick={() => addSkill(s)}
                className="text-xs px-2.5 py-1 rounded-full border border-indigo-200 text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition-colors"
              >
                + {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Skills list */}
      {skills.length > 0 ? (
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
                  {SKILL_LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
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
      ) : (
        <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-xl">
          <p className="text-sm text-gray-500">No skills added yet. Type a skill above or use quick-add.</p>
        </div>
      )}
    </div>
  );
}
