import { ResumeData } from "@/types/resume";
import { formatDate, resolveSectionOrder } from "@/lib/utils";
import { accentVars } from "@/lib/accentColors";
import { resolveFontFamily } from "@/lib/fonts";

interface Props {
  data: ResumeData;
}

export function ExecutiveTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;

  const sections: Record<string, React.ReactNode> = {
    summary: summary && (
      <section key="summary">
        <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent)] mb-2">Executive Summary</h2>
        <p className="text-sm leading-relaxed text-gray-700 border-l-4 border-[var(--accent-border)] pl-3">{summary}</p>
      </section>
    ),
    experience: workExperience.length > 0 && (
      <section key="experience">
        <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent)] mb-3">Career History</h2>
        <div className="space-y-4">
          {workExperience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline border-b border-dotted border-gray-300 pb-0.5 mb-1">
                <div>
                  <span className="font-bold text-sm">{exp.position}</span>
                  <span className="text-gray-500 text-sm"> — </span>
                  <span className="text-sm italic text-gray-600">{exp.company}{exp.location ? `, ${exp.location}` : ""}</span>
                </div>
                <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                  {formatDate(exp.startDate)} – {exp.current ? "Present" : formatDate(exp.endDate)}
                </span>
              </div>
              {exp.description && (
                <p className="text-xs leading-relaxed text-gray-600 whitespace-pre-line">{exp.description}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education">
        <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent)] mb-2">Education</h2>
        <div className="space-y-2">
          {education.map((edu) => (
            <div key={edu.id}>
              <h3 className="text-sm font-bold">{edu.degree} in {edu.field}</h3>
              <p className="text-xs italic text-gray-600">{edu.institution}</p>
              <p className="text-xs text-gray-400">
                {formatDate(edu.startDate)} – {edu.current ? "Present" : formatDate(edu.endDate)}
                {edu.gpa ? ` · ${edu.gpa}` : ""}
              </p>
            </div>
          ))}
        </div>
      </section>
    ),
    skills: skills.length > 0 && (
      <section key="skills">
        <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent)] mb-2">Core Competencies</h2>
        <div className="grid grid-cols-2 gap-x-2 gap-y-1">
          {skills.map((skill) => (
            <div key={skill.id} className="text-xs text-gray-700 flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-[var(--accent)] flex-shrink-0" />
              {skill.name}
            </div>
          ))}
        </div>
      </section>
    ),
  };

  return (
    <div className="w-full bg-white text-gray-900" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Times New Roman', Times, serif"), ...accentVars(data.accentColor, "#b45309", data.accentGradient) }}>
      {/* Gold top border */}
      <div className="h-1.5 bg-gradient-to-r from-[var(--accent-dark)] via-[var(--accent)] to-[var(--accent-dark)]" />

      <div className="px-10 pt-7 pb-8">
        {/* Header */}
        <div className="text-center mb-6 pb-5 border-b border-gray-300">
          <h1 className="text-3xl font-bold tracking-wide uppercase text-gray-800">{p.fullName || "Your Name"}</h1>
          {p.jobTitle && <p className="mt-1 text-base tracking-widest text-[var(--accent)] uppercase text-xs font-semibold">{p.jobTitle}</p>}
          <div className="mt-3 flex justify-center flex-wrap gap-x-5 text-xs text-gray-500">
            {p.email && <span>{p.email}</span>}
            {p.phone && <span>·</span>}
            {p.phone && <span>{p.phone}</span>}
            {p.location && <span>·</span>}
            {p.location && <span>{p.location}</span>}
            {p.linkedin && <span>·</span>}
            {p.linkedin && <span>{p.linkedin}</span>}
          </div>
        </div>

        <div className="space-y-5">
          {resolveSectionOrder(data.sectionOrder).map((key) => sections[key])}
        </div>
      </div>

      <div className="h-1 bg-gradient-to-r from-[var(--accent-dark)] via-[var(--accent)] to-[var(--accent-dark)]" />
    </div>
  );
}
