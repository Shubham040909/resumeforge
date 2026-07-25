"use client";
import { useRef, useState } from "react";
import { useResumeStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Camera, X } from "lucide-react";
import { getInitials } from "@/lib/utils";

const MAX_DIMENSION = 400;

/** Downscales the chosen image client-side and returns a JPEG data URI — no server upload needed. */
function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Could not read image"));
      img.onload = () => {
        const scale = Math.min(1, MAX_DIMENSION / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas not supported"));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function PersonalInfoStep() {
  const { data, setData } = useResumeStore();
  const p = data.personalInfo;
  const inputRef = useRef<HTMLInputElement>(null);
  const [photoError, setPhotoError] = useState("");

  const update = (field: string, value: string) => {
    setData({ personalInfo: { ...p, [field]: value } });
  };

  const handlePhotoChange = async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhotoError("Please choose an image file.");
      return;
    }
    setPhotoError("");
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      update("photoUrl", dataUrl);
    } catch {
      setPhotoError("Could not process that image. Try a different file.");
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Personal Information</h2>
        <p className="mt-1 text-sm text-gray-500">Tell employers who you are and how to reach you.</p>
      </div>

      {/* Photo upload — optional, used by the Photo Modern / Photo Executive templates */}
      <div className="flex items-center gap-4">
        <div className="relative">
          {p.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.photoUrl} alt="" className="w-16 h-16 rounded-full object-cover border border-gray-200" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-lg font-bold text-indigo-600">
              {getInitials(p.fullName)}
            </div>
          )}
          {p.photoUrl && (
            <button
              type="button"
              onClick={() => update("photoUrl", "")}
              className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-500 hover:text-red-600 hover:border-red-200"
              title="Remove photo"
            >
              <X size={12} />
            </button>
          )}
        </div>
        <div>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handlePhotoChange(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            <Camera size={14} />
            {p.photoUrl ? "Change photo" : "Add a profile photo"}
          </button>
          <p className="text-xs text-gray-400 mt-0.5">Optional — used by photo-friendly templates.</p>
          {photoError && <p className="text-xs text-red-600 mt-0.5">{photoError}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Full Name *"
          placeholder="John Doe"
          value={p.fullName}
          onChange={(e) => update("fullName", e.target.value)}
        />
        <Input
          label="Job Title"
          placeholder="Software Engineer"
          value={p.jobTitle || ""}
          onChange={(e) => update("jobTitle", e.target.value)}
        />
        <Input
          label="Email *"
          type="email"
          placeholder="john@example.com"
          value={p.email}
          onChange={(e) => update("email", e.target.value)}
        />
        <Input
          label="Phone"
          type="tel"
          placeholder="+91 98765 43210"
          value={p.phone}
          onChange={(e) => update("phone", e.target.value)}
        />
        <Input
          label="Location"
          placeholder="Bengaluru, Karnataka"
          value={p.location}
          onChange={(e) => update("location", e.target.value)}
        />
        <Input
          label="Website"
          placeholder="https://yoursite.com"
          value={p.website || ""}
          onChange={(e) => update("website", e.target.value)}
        />
        <Input
          label="LinkedIn"
          placeholder="linkedin.com/in/johndoe"
          value={p.linkedin || ""}
          onChange={(e) => update("linkedin", e.target.value)}
        />
        <Input
          label="GitHub"
          placeholder="github.com/johndoe"
          value={p.github || ""}
          onChange={(e) => update("github", e.target.value)}
        />
      </div>
    </div>
  );
}
