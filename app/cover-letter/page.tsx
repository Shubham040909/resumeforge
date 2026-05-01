"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { Navbar } from "@/components/landing/Navbar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Save, Copy, CheckCheck, Download, FileEdit } from "lucide-react";

const TEMPLATES = [
  {
    key: "standard",
    label: "Standard",
    generate: (d: FormData) => `Dear Hiring Manager,

I am writing to express my strong interest in the ${d.jobTitle} position at ${d.company}. With my background in ${d.skills || "relevant fields"}, I am confident in my ability to make a meaningful contribution to your team.

${d.summary ? `${d.summary}\n\n` : ""}Throughout my career, I have developed a strong foundation in ${d.skills || "key skills relevant to this role"}. I am particularly drawn to ${d.company} because of its commitment to excellence and innovation, and I am excited about the opportunity to bring my expertise to your organization.

I would welcome the opportunity to discuss how my background aligns with the needs of your team. Thank you for considering my application.

Sincerely,
${d.name}`,
  },
  {
    key: "enthusiastic",
    label: "Enthusiastic",
    generate: (d: FormData) => `Dear ${d.company} Team,

I was thrilled to come across the ${d.jobTitle} opening at ${d.company} — this role feels tailor-made for where I am in my career and where I want to go.

${d.summary || `I bring hands-on experience in ${d.skills || "this field"} and a passion for delivering results.`}

What excites me most about ${d.company} is the chance to work with a team that values ${d.skills ? `expertise in ${d.skills}` : "quality and innovation"}. I thrive in fast-paced environments and love tackling complex problems with creative solutions.

I would love to chat about how I can contribute to ${d.company}'s mission. Looking forward to connecting!

Best,
${d.name}`,
  },
  {
    key: "concise",
    label: "Concise",
    generate: (d: FormData) => `Dear Hiring Manager,

I'm applying for the ${d.jobTitle} role at ${d.company}.

${d.summary || `I have experience in ${d.skills || "relevant areas"} and am ready to contribute from day one.`}

My key strengths include ${d.skills || "problem-solving, communication, and technical expertise"}. I'm confident I can add immediate value to your team.

Available for an interview at your convenience.

Best regards,
${d.name}`,
  },
];

interface FormData {
  name: string;
  jobTitle: string;
  company: string;
  skills: string;
  summary: string;
}

export default function CoverLetterPage() {
  const { data: session } = useSession();
  const [form, setForm] = useState<FormData>({
    name: (session?.user?.name) || "",
    jobTitle: "",
    company: "",
    skills: "",
    summary: "",
  });
  const [selectedTemplate, setSelectedTemplate] = useState("standard");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const updateForm = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const generateLetter = () => {
    if (!form.jobTitle || !form.company) {
      setError("Job title and company name are required.");
      return;
    }
    setError("");
    const tmpl = TEMPLATES.find((t) => t.key === selectedTemplate) || TEMPLATES[0];
    const generated = tmpl.generate({ ...form, name: form.name || "Your Name" });
    setContent(generated);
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
    a.download = `cover-letter-${form.company.toLowerCase().replace(/\s+/g, "-") || "draft"}.txt`;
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
            Fill in your details, pick a tone, and generate a ready-to-send cover letter.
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
                label="Brief Summary (optional)"
                placeholder="5 years of experience building full-stack web applications..."
                value={form.summary}
                rows={3}
                onChange={(e) => updateForm("summary", e.target.value)}
              />

              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Tone / Style</p>
                <div className="grid grid-cols-3 gap-2">
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.key}
                      onClick={() => setSelectedTemplate(t.key)}
                      className={`px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
                        selectedTemplate === t.key
                          ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                          : "border-gray-200 text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-sm text-red-600">
                  {error}
                </div>
              )}

              <Button onClick={generateLetter} className="w-full gap-2">
                <FileEdit size={16} />
                Generate Cover Letter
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
                      <FileEdit size={24} className="text-indigo-400" />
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
