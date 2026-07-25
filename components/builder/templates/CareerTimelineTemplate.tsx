import { ResumeData } from "@/types/resume";
import { formatDate, resolveSectionOrder } from "@/lib/utils";
import { accentVars } from "@/lib/accentColors";
import { resolveFontFamily } from "@/lib/fonts";

interface Props {
  data: ResumeData;
}

export function CareerTimelineTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;

  const sections: Record<string, React.ReactNode> = {
    summary: summary && (
      <p key="summary" className="text-sm leading-relaxed text-gray-700 mb-6">{summary}</p>
    ),
    experience: workExperience.length > 0 && (
      <section key="experience" className="mb-8">
        <h2 className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-[#1e3a2f] mb-4">
          <span className="w-4 h-0.5 bg-[var(--accent)] inline-block" /> Career Timeline
        </h2>
        <div className="relative pl-8 space-y-6 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-gray-300">
          {workExperience.map((exp, i) => (
            <div key={exp.id} className="relative">
              <span
                className={`absolute -left-8 top-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  i === 0 ? "border-[var(--accent)]" : "border-gray-300 bg-[#f5f4f0]"
                }`}
              >
                {i === 0 && <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />}
              </span>
              <div className="flex justify-between items-baseline gap-3">
                <h3 className="font-bold text-sm text-[#1e3a2f]">{exp.position}</h3>
                <span className="text-xs font-semibold text-[var(--accent)] whitespace-nowrap">
                  {formatDate(exp.startDate)} — {exp.current ? "PRESENT" : formatDate(exp.endDate)}
                </span>
              </div>
              <p className="text-xs text-gray-500 mb-1">{exp.company}</p>
              {exp.description && (
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{exp.description}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    ),
    skills: skills.length > 0 && (
      <div key="skills" className="bg-white rounded-xl p-6 mb-5">
        <h2 className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-[#1e3a2f] mb-3">
          <span className="w-4 h-0.5 bg-[var(--accent)] inline-block" /> Skills
        </h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <span key={s.id} className="text-xs font-semibold text-[#1e3a2f] bg-[#f5f4f0] rounded-lg px-3 py-1.5">
              {s.name}
            </span>
          ))}
        </div>
      </div>
    ),
    education: education.length > 0 && (
      <div key="education" className="bg-white rounded-xl p-6 mb-5">
        <h2 className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-[#1e3a2f] mb-3">
          <span className="w-4 h-0.5 bg-[var(--accent)] inline-block" /> Education
        </h2>
        <div className="space-y-2.5">
          {education.map((edu) => (
            <div key={edu.id} className="text-xs">
              <p className="font-bold text-sm text-gray-900">{edu.degree}{edu.field ? `, ${edu.field}` : ""}</p>
              <p className="text-gray-500">{edu.institution} · {formatDate(edu.startDate)} — {edu.current ? "Present" : formatDate(edu.endDate)}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  };

  return (
    <div className="w-full bg-[#f5f4f0] text-gray-900 min-h-[1056px]" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Inter', sans-serif"), ...accentVars(data.accentColor, "#d97706", data.accentGradient) }}>
      <div className="px-10 py-8 text-white" style={{ background: "#1e3a2f" }}>
        <div className="flex justify-between items-start gap-6">
          <div>
            <h1 className="text-4xl leading-tight" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Georgia', serif") }}>{p.fullName || "Your Name"}</h1>
            {p.jobTitle && <p className="mt-1 text-xs font-bold tracking-[0.3em] uppercase text-white/80">{p.jobTitle}</p>}
          </div>
          <div className="text-xs text-white/70 text-right space-y-0.5 whitespace-nowrap">
            {p.email && <p>{p.email}</p>}
            {p.phone && <p>{p.phone}</p>}
            {(p.location || p.linkedin) && <p>{[p.location, p.linkedin].filter(Boolean).join(" · ")}</p>}
          </div>
        </div>
      </div>

      <div className="px-10 py-8">
        {resolveSectionOrder(data.sectionOrder).map((key) => sections[key])}
      </div>
    </div>
  );
}
