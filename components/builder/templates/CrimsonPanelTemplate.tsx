import { ResumeData } from "@/types/resume";
import { formatDate } from "@/lib/utils";

interface Props {
  data: ResumeData;
}

const LEVEL_PERCENT: Record<string, number> = {
  Beginner: 45,
  Intermediate: 65,
  Advanced: 85,
  Expert: 95,
};

export function CrimsonPanelTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;
  const initials = (p.fullName || "Your Name")
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="w-full bg-white text-gray-900 flex min-h-[1056px]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="flex-1 px-9 py-9 space-y-6">
        {education.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Education</h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-bold text-sm text-gray-900">{edu.institution}</h3>
                  <p className="text-xs text-gray-500">
                    {edu.degree}{edu.field ? `, ${edu.field}` : ""} ({formatDate(edu.startDate)}–{edu.current ? "Present" : formatDate(edu.endDate)})
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {workExperience.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Work Experience</h2>
            <div className="space-y-3.5">
              {workExperience.map((exp) => (
                <div key={exp.id}>
                  <h3 className="font-bold text-sm text-gray-900">
                    {exp.company}, {formatDate(exp.startDate)}–{exp.current ? "Now" : formatDate(exp.endDate)}
                  </h3>
                  <p className="text-xs font-semibold text-gray-500 mb-0.5">{exp.position}</p>
                  {exp.description && (
                    <p className="text-xs leading-relaxed text-gray-600 whitespace-pre-line">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Skills</h2>
            <div className="flex gap-6">
              {skills.slice(0, 4).map((s) => {
                const pct = s.level ? LEVEL_PERCENT[s.level] : 75;
                return (
                  <div key={s.id} className="flex flex-col items-center gap-1.5">
                    <div
                      className="relative w-16 h-16 rounded-full"
                      style={{ background: `conic-gradient(#e15b64 ${pct}%, #f0f0f0 ${pct}%)` }}
                    >
                      <div className="absolute inset-[5px] rounded-full bg-white" />
                    </div>
                    <span className="text-[11px] text-gray-600">{s.name}</span>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>

      <aside
        className="w-[280px] px-7 py-9 flex flex-col text-white"
        style={{ background: "linear-gradient(160deg, #ef8687, #b23b3d)" }}
      >
        <h1 className="text-3xl font-extrabold leading-[1.1]">{p.fullName || "Your Name"}</h1>
        {p.jobTitle && <p className="mt-2 italic text-sm text-red-50">{p.jobTitle}</p>}
        {summary && <p className="mt-4 text-xs leading-relaxed text-red-50">{summary}</p>}

        <div className="mt-auto flex justify-center py-6">
          <div className="w-28 h-28 rounded-full bg-black/20 flex items-center justify-center text-2xl font-bold">
            {initials}
          </div>
        </div>

        <div className="space-y-3 text-xs">
          {p.phone && (
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-full bg-sky-500 flex items-center justify-center text-[10px]">☎</span>
              {p.phone}
            </div>
          )}
          {p.email && (
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-full bg-sky-500 flex items-center justify-center text-[10px]">✉</span>
              {p.email}
            </div>
          )}
          {p.location && (
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-full bg-sky-500 flex items-center justify-center text-[10px]">⚲</span>
              {p.location}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
