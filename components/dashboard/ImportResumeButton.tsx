"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Upload } from "lucide-react";

export function ImportResumeButton() {
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleFile = async (file: File) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const importRes = await fetch("/api/resumes/import", { method: "POST", body: formData });
      const importResult = await importRes.json();
      if (!importRes.ok) {
        alert(importResult.error || "Could not import resume.");
        return;
      }

      const createRes = await fetch("/api/resumes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: importResult.data.personalInfo.fullName
            ? `${importResult.data.personalInfo.fullName}'s Resume`
            : "Imported Resume",
          template: "modern",
          data: importResult.data,
        }),
      });
      const created = await createRes.json();
      router.push(`/builder/${created.id}`);
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div
      onClick={() => !loading && inputRef.current?.click()}
      className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group"
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
      <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center mb-3">
        <Upload size={20} className="text-emerald-600" />
      </div>
      <p className="font-semibold text-gray-900 text-sm">
        {loading ? "Importing..." : "Import Resume"}
      </p>
      <p className="text-xs text-gray-500 mt-0.5">Upload a PDF or DOCX to auto-fill</p>
    </div>
  );
}
