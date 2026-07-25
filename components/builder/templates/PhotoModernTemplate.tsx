import { ResumeData } from "@/types/resume";
import { formatDate, resolveSectionOrder, getInitials } from "@/lib/utils";
import { accentVars } from "@/lib/accentColors";
import { resolveFontFamily } from "@/lib/fonts";

interface Props {
  data: ResumeData;
}

export function PhotoModernTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;

  const sections: Record<string, React.ReactNode> = {
    summary: summary && (
      <section key="summary">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">Profile</h2>
        <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
      </section>
    ),
    experience: workExperience.length > 0 && (
      <section key="experience">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-3">Experience</h2>
        <div className="space-y-4">
          {workExperience.map((exp) => (
            <div key={exp.id}>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-sm text-gray-900">{exp.position}</h3>
                  <p className="text-[var(--accent)] text-sm">{exp.company}{exp.location ? ` · ${exp.location}` : ""}</p>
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
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-3">Education</h2>
        <div className="space-y-3">
          {education.map((edu) => (
            <div key={edu.id} className="flex justify-between">
              <div>
                <h3 className="font-semibold text-sm text-gray-900">{edu.degree} in {edu.field}</h3>
                <p className="text-sm text-gray-600">{edu.institution}{edu.location ? ` · ${edu.location}` : ""}</p>
                {edu.gpa && <p className="text-xs text-gray-500">{edu.gpa}</p>}
              </div>
              <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                {formatDate(edu.startDate)} – {edu.current ? "Present" : formatDate(edu.endDate)}
              </span>
            </div>
          ))}
        </div>
      </section>
    ),
    skills: skills.length > 0 && (
      <section key="skills">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill.id} className="rounded-md bg-[var(--accent-softer)] px-3 py-1 text-xs font-medium text-[var(--accent-dark)]">
              {skill.name}
            </span>
          ))}
        </div>
      </section>
    ),
  };

  return (
    <div className="w-full bg-white font-sans text-gray-900" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Inter', sans-serif"), ...accentVars(data.accentColor, "#1d4ed8", data.accentGradient) }}>
      {/* Header — name/title on the left, photo top-right */}
      <div className="px-10 pt-9 pb-6 flex items-start justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">{p.fullName || "Your Name"}</h1>
          {p.jobTitle && <p className="mt-1.5 text-base font-medium text-[var(--accent)]">{p.jobTitle}</p>}
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
            {p.email && <span>{p.email}</span>}
            {p.phone && <span>{p.phone}</span>}
            {p.location && <span>{p.location}</span>}
            {p.linkedin && <span>{p.linkedin}</span>}
            {p.website && <span>{p.website}</span>}
          </div>
        </div>

        {p.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.photoUrl}
            alt=""
            className="w-24 h-24 rounded-full object-cover border-4 border-[var(--accent-softer)] flex-shrink-0"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-[var(--accent)] text-white flex items-center justify-center text-2xl font-bold flex-shrink-0">
            {getInitials(p.fullName)}
          </div>
        )}
      </div>

      <div className="h-0.5 bg-gradient-to-r from-[var(--accent)] via-[var(--accent-border)] to-transparent mx-10" />

      <div className="px-10 py-6 space-y-6">
        {resolveSectionOrder(data.sectionOrder).map((key) => sections[key])}
      </div>
    </div>
  );
}
