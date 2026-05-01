"use client";
import { useResumeStore } from "@/lib/store";
import { Input } from "@/components/ui/input";

export function PersonalInfoStep() {
  const { data, setData } = useResumeStore();
  const p = data.personalInfo;

  const update = (field: string, value: string) => {
    setData({ personalInfo: { ...p, [field]: value } });
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Personal Information</h2>
        <p className="mt-1 text-sm text-gray-500">Tell employers who you are and how to reach you.</p>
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
          placeholder="+1 (555) 000-0000"
          value={p.phone}
          onChange={(e) => update("phone", e.target.value)}
        />
        <Input
          label="Location"
          placeholder="San Francisco, CA"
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
