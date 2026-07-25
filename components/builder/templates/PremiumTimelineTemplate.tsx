import { ResumeData } from "@/types/resume";
import { formatDate, resolveSectionOrder } from "@/lib/utils";
import { accentVars } from "@/lib/accentColors";
import { resolveFontFamily } from "@/lib/fonts";

interface Props {
  data: ResumeData;
}

export function PremiumTimelineTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;

  const sections: Record<string, React.ReactNode> = {
    summary: summary && (
      <section key="summary">
        <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--accent)] mb-3">Profile</h2>
        <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
      </section>
    ),
    experience: workExperience.length > 0 && (
      <section key="experience">
        <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--accent)] mb-4">Experience</h2>
        <div className="relative pl-6 space-y-6 border-l-2 border-[var(--accent-border)]">
          {workExperience.map((exp) => (
            <div key={exp.id} className="relative">
              <span className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-[var(--accent)] ring-4 ring-[var(--accent-softer)]" />
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-sm">{exp.position}</h3>
                  <p className="text-gray-600 text-sm">{exp.company}{exp.location ? ` · ${exp.location}` : ""}</p>
                </div>
                <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                  {formatDate(exp.startDate)} – {exp.current ? "Present" : formatDate(exp.endDate)}
                </span>
              </div>
              {exp.description && (
                <p className="mt-1.5 text-xs leading-relaxed text-gray-600 whitespace-pre-line">{exp.description}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education">
        <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--accent)] mb-4">Education</h2>
        <div className="relative pl-6 space-y-4 border-l-2 border-[var(--accent-border)]">
          {education.map((edu) => (
            <div key={edu.id} className="relative">
              <span className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-[var(--accent)] ring-4 ring-[var(--accent-softer)]" />
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-sm">{edu.degree} in {edu.field}</h3>
                  <p className="text-gray-600 text-sm">{edu.institution}{edu.location ? ` · ${edu.location}` : ""}</p>
                  {edu.gpa && <p className="text-xs text-gray-500">{edu.gpa}</p>}
                </div>
                <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                  {formatDate(edu.startDate)} – {edu.current ? "Present" : formatDate(edu.endDate)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    ),
    skills: skills.length > 0 && (
      <section key="skills">
        <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--accent)] mb-3">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill.id}
              className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-softer)] px-3 py-1 text-xs font-medium text-[var(--accent-dark)]"
            >
              {skill.name}
            </span>
          ))}
        </div>
      </section>
    ),
  };

  return (
    <div className="w-full bg-white text-gray-900" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Georgia', serif"), ...accentVars(data.accentColor, "#047857", data.accentGradient) }}>
      {/* Header */}
      <div className="px-10 py-10 border-b-4 border-[var(--accent)]">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">{p.fullName || "Your Name"}</h1>
        {p.jobTitle && <p className="mt-1.5 text-[var(--accent)] text-lg">{p.jobTitle}</p>}
        <div
          className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-gray-500"
          style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Inter', sans-serif") }}
        >
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
          {p.linkedin && <span>{p.linkedin}</span>}
          {p.website && <span>{p.website}</span>}
        </div>
      </div>

      <div className="px-10 py-8 space-y-8" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Inter', sans-serif") }}>
        {resolveSectionOrder(data.sectionOrder).map((key) => sections[key])}
      </div>
    </div>
  );
}
