"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { Navbar } from "@/components/landing/Navbar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Sparkles, Save, Copy, CheckCheck, Download } from "lucide-react";

export default function CoverLetterPage() {
  const { data: session } = useSession();
  const [form, setForm] = useState({
    name: session?.user?.name || "",
    jobTitle: "",
    company: "",
    skills: "",
    summary: "",
  });
  const [content, setContent] = useState("");
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const updateForm = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const generateLetter = async () => {
    if (!form.jobTitle || !form.company) {
      setError("Job title and company are required.");
      return;
    }
    setGenerating(true);
    setError("");
    try {
      const res = await fetch("/api/ai/cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name || "Applicant",
          jobTitle: form.jobTitle,
          company: form.company,
          skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
          summary: form.summary,
          experience: [],
        }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setContent(data.content);
    } catch {
      setError("Failed to generate cover letter. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  const saveLetter = async () => {
    if (!session) return;
    setSaving(true);
    try {
      await fetch("/api/cover-letters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `Cover Letter – ${form.jobTitle} at ${form.company}`,
          content,
          jobTitle: form.jobTitle,
          company: form.company,
        }),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      // ignore
    } finally {
      setSaving(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadTxt = () => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cover-letter-${form.company.toLowerCase().replace(/\s/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Cover Letter Builder</h1>
          <p className="mt-1 text-sm text-gray-500">
            Fill in the details and let AI write a personalized cover letter for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input form */}
          <div className="space-y-5">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
              <h2 className="font-semibold text-gray-900">Your details</h2>
              <Input
                label="Your Name"
                placeholder="John Doe"
                value={form.name}
                onChange={(e) => updateForm("name", e.target.value)}
              />
              <Input
                label="Job Title you're applying for *"
                placeholder="Senior Software Engineer"
                value={form.jobTitle}
                onChange={(e) => updateForm("jobTitle", e.target.value)}
              />
              <Input
                label="Company Name *"
                placeholder="Google"
                value={form.company}
                onChange={(e) => updateForm("company", e.target.value)}
              />
              <Input
                label="Your Key Skills"
                placeholder="React, Node.js, TypeScript (comma-separated)"
                value={form.skills}
                onChange={(e) => updateForm("skills", e.target.value)}
              />
              <Textarea
                label="Brief Summary of Your Experience"
                placeholder="5 years of experience building full-stack web applications..."
                value={form.summary}
                rows={4}
                onChange={(e) => updateForm("summary", e.target.value)}
              />

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-sm text-red-600">
                  {error}
                </div>
              )}

              <Button
                onClick={generateLetter}
                loading={generating}
                className="w-full gap-2"
              >
                {!generating && <Sparkles size={16} />}
                Generate Cover Letter with AI
              </Button>
            </div>
          </div>

          {/* Output */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">Cover Letter</h2>
              {content && (
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={copyToClipboard} className="gap-1.5">
                    {copied ? <CheckCheck size={14} className="text-green-600" /> : <Copy size={14} />}
                    {copied ? "Copied!" : "Copy"}
                  </Button>
                  <Button variant="outline" size="sm" onClick={downloadTxt} className="gap-1.5">
                    <Download size={14} />
                    Download
                  </Button>
                  {session && (
                    <Button variant="secondary" size="sm" onClick={saveLetter} loading={saving} className="gap-1.5">
                      <Save size={14} />
                      {saved ? "Saved!" : "Save"}
                    </Button>
                  )}
                </div>
              )}
            </div>

            <div className="flex-1 bg-white rounded-2xl border border-gray-200 overflow-hidden">
              {content ? (
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full h-full min-h-[500px] border-none focus:ring-0 rounded-2xl p-6 text-sm leading-relaxed"
                  rows={24}
                />
              ) : (
                <div className="h-full min-h-[400px] flex items-center justify-center text-center px-8 py-16">
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mx-auto mb-4">
                      <Sparkles size={24} className="text-indigo-400" />
                    </div>
                    <p className="font-medium text-gray-700">Your cover letter will appear here</p>
                    <p className="text-sm text-gray-500 mt-1">Fill in the form and click Generate</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
