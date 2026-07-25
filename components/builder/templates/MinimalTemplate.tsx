import { ResumeData } from "@/types/resume";
import { formatDate, resolveSectionOrder } from "@/lib/utils";
import { accentVars } from "@/lib/accentColors";
import { resolveFontFamily } from "@/lib/fonts";

interface Props {
  data: ResumeData;
}

export function MinimalTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;

  const sections: Record<string, React.ReactNode> = {
    summary: summary && (
      <section key="summary">
        <p className="text-sm leading-relaxed text-gray-600">{summary}</p>
      </section>
    ),
    experience: workExperience.length > 0 && (
      <section key="experience">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-3">Experience</h2>
        <div className="space-y-4">
          {workExperience.map((exp) => (
            <div key={exp.id} className="grid grid-cols-[1fr_auto] gap-4">
              <div>
                <h3 className="text-sm font-medium">{exp.position}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{exp.company}</p>
                {exp.description && (
                  <p className="mt-1.5 text-xs leading-relaxed text-gray-500 whitespace-pre-line">{exp.description}</p>
                )}
              </div>
              <span className="text-xs text-gray-400 whitespace-nowrap text-right">
                {formatDate(exp.startDate)} – {exp.current ? "Now" : formatDate(exp.endDate)}
              </span>
            </div>
          ))}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-3">Education</h2>
        <div className="space-y-3">
          {education.map((edu) => (
            <div key={edu.id} className="grid grid-cols-[1fr_auto] gap-4">
              <div>
                <h3 className="text-sm font-medium">{edu.degree} · {edu.field}</h3>
                <p className="text-xs text-gray-500">{edu.institution}</p>
              </div>
              <span className="text-xs text-gray-400 whitespace-nowrap text-right">
                {formatDate(edu.startDate)} – {edu.current ? "Now" : formatDate(edu.endDate)}
              </span>
            </div>
          ))}
        </div>
      </section>
    ),
    skills: skills.length > 0 && (
      <section key="skills">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-3">Skills</h2>
        <div className="flex flex-wrap gap-1.5">
          {skills.map((skill) => (
            <span key={skill.id} className="text-xs text-gray-600 border border-gray-200 rounded px-2 py-0.5">
              {skill.name}
            </span>
          ))}
        </div>
      </section>
    ),
  };

  return (
    <div className="w-full bg-white text-gray-900" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Helvetica Neue', Helvetica, Arial, sans-serif"), ...accentVars(data.accentColor, "#111827", data.accentGradient) }}>
      <div className="px-10 py-8 space-y-6">
        {/* Header — deliberately monochrome; the accent shows only as a thin rule under the name */}
        <div>
          <h1 className="text-4xl font-light tracking-tight text-gray-800">{p.fullName || "Your Name"}</h1>
          {p.jobTitle && <p className="mt-1 text-base text-gray-500">{p.jobTitle}</p>}
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-gray-400">
            {p.email && <span>{p.email}</span>}
            {p.phone && <span>{p.phone}</span>}
            {p.location && <span>{p.location}</span>}
            {p.linkedin && <span>{p.linkedin}</span>}
          </div>
          <div className="mt-4 w-10 h-[3px] bg-[var(--accent)]" />
        </div>

        {resolveSectionOrder(data.sectionOrder).map((key) => sections[key])}
      </div>
    </div>
  );
}
