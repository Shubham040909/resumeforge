import { ResumeData } from "@/types/resume";
import { formatDate, resolveSectionOrder } from "@/lib/utils";
import { accentVars } from "@/lib/accentColors";
import { resolveFontFamily } from "@/lib/fonts";

interface Props {
  data: ResumeData;
}

export function SwissTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;
  const nameParts = (p.fullName || "Your Name").split(" ");
  const mid = Math.ceil(skills.length / 2);
  const colA = skills.slice(0, mid);
  const colB = skills.slice(mid);

  const sections: Record<string, React.ReactNode> = {
    summary: summary && (
      <div key="summary" className="grid grid-cols-[130px_1fr] gap-4 py-4 border-t border-gray-200">
        <p className="text-xs font-bold tracking-widest uppercase text-[var(--accent)]">Profile</p>
        <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
      </div>
    ),
    experience: workExperience.length > 0 && (
      <div key="experience" className="grid grid-cols-[130px_1fr] gap-4 py-4 border-t border-gray-200">
        <p className="text-xs font-bold tracking-widest uppercase text-[var(--accent)]">Experience</p>
        <div className="space-y-4">
          {workExperience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline gap-3">
                <h3 className="font-extrabold text-sm uppercase text-gray-900">{exp.position}</h3>
                <span className="text-xs text-gray-400 whitespace-nowrap">
                  {formatDate(exp.startDate)} — {exp.current ? "Present" : formatDate(exp.endDate)}
                </span>
              </div>
              <p className="text-xs text-gray-500 mb-1">{exp.company}</p>
              {exp.description && (
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{exp.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    ),
    skills: skills.length > 0 && (
      <div key="skills" className="grid grid-cols-[130px_1fr] gap-4 py-4 border-t border-gray-200">
        <p className="text-xs font-bold tracking-widest uppercase text-[var(--accent)]">Skills</p>
        <div className="grid grid-cols-2 gap-x-6">
          {[colA, colB].map((col, ci) => (
            <div key={ci}>
              {col.map((s) => (
                <div key={s.id} className="flex justify-between border-b border-gray-100 py-2 text-sm">
                  <span className="text-gray-800">{s.name}</span>
                  {s.level && <span className="font-bold text-[var(--accent)]">{s.level}</span>}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    ),
    education: education.length > 0 && (
      <div key="education" className="grid grid-cols-[130px_1fr] gap-4 py-4 border-t border-gray-200">
        <p className="text-xs font-bold tracking-widest uppercase text-[var(--accent)]">Education</p>
        <div className="space-y-2">
          {education.map((edu) => (
            <div key={edu.id} className="flex justify-between items-baseline">
              <div>
                <h4 className="font-extrabold text-sm uppercase text-gray-900">{edu.degree}{edu.field ? `, ${edu.field}` : ""}</h4>
                <p className="text-xs text-gray-500">{edu.institution}</p>
              </div>
              <span className="text-xs text-gray-400 whitespace-nowrap">
                {formatDate(edu.startDate)} — {edu.current ? "Present" : formatDate(edu.endDate)}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  };

  return (
    <div className="w-full bg-white text-gray-900 px-12 py-10" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Inter', sans-serif"), ...accentVars(data.accentColor, "#e11d48", data.accentGradient) }}>
      <div className="flex justify-between items-start gap-6">
        <h1 className="text-5xl font-black leading-[0.95] tracking-tight uppercase">
          {nameParts.slice(0, -1).join(" ")}<br />
          <span className="text-[var(--accent)]">{nameParts.slice(-1)}</span>
        </h1>
        <div className="text-xs text-gray-500 text-right space-y-0.5 pt-1 whitespace-nowrap">
          {p.email && <p>{p.email}</p>}
          {p.phone && <p>{p.phone}</p>}
          {p.location && <p>{p.location}</p>}
          {p.website && <p>{p.website}</p>}
        </div>
      </div>

      <div className="h-1 bg-gray-900 mt-5 mb-3" />
      {p.jobTitle && <p className="text-sm font-bold tracking-[0.3em] uppercase text-[var(--accent)] mb-6">{p.jobTitle}</p>}

      {resolveSectionOrder(data.sectionOrder).map((key) => sections[key])}
    </div>
  );
}
