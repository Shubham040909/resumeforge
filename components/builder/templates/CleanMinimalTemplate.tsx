import { ResumeData } from "@/types/resume";
import { formatDate, resolveSectionOrder } from "@/lib/utils";
import { accentVars } from "@/lib/accentColors";
import { resolveFontFamily } from "@/lib/fonts";

interface Props {
  data: ResumeData;
}

export function CleanMinimalTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;
  const nameParts = (p.fullName || "Your Name").split(" ");

  const sections: Record<string, React.ReactNode> = {
    summary: summary && (
      <section key="summary" className="mb-7">
        <h2 className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-gray-900 mb-2.5">
          <span className="w-3 h-px bg-[var(--accent)]" /> Profile
        </h2>
        <p className="text-sm leading-relaxed text-gray-600">{summary}</p>
      </section>
    ),
    experience: workExperience.length > 0 && (
      <section key="experience" className="mb-7">
        <h2 className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-gray-900 mb-4">
          <span className="w-3 h-px bg-[var(--accent)]" /> Experience
        </h2>
        <div className="space-y-5">
          {workExperience.map((exp) => (
            <div key={exp.id} className="grid grid-cols-[120px_1fr] gap-4">
              <p className="text-xs text-gray-400 pt-0.5">
                {formatDate(exp.startDate)} — {exp.current ? "Present" : formatDate(exp.endDate)}
              </p>
              <div>
                <h3 className="font-bold text-sm text-gray-900">{exp.position}</h3>
                <p className="text-xs font-semibold text-[var(--accent)] mb-1">{exp.company}</p>
                {exp.description && (
                  <p className="text-xs leading-relaxed text-gray-600 whitespace-pre-line">{exp.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education" className="mb-7">
        <h2 className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-gray-900 mb-2.5">
          <span className="w-3 h-px bg-[var(--accent)]" /> Education
        </h2>
        <div className="space-y-2">
          {education.map((edu) => (
            <div key={edu.id}>
              <p className="font-bold text-sm text-gray-900">{edu.degree}{edu.field ? `, ${edu.field}` : ""}</p>
              <p className="text-xs text-gray-500">{edu.institution} · {formatDate(edu.startDate)} — {edu.current ? "Present" : formatDate(edu.endDate)}</p>
            </div>
          ))}
        </div>
      </section>
    ),
    skills: skills.length > 0 && (
      <section key="skills" className="mb-7">
        <h2 className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-gray-900 mb-2.5">
          <span className="w-3 h-px bg-[var(--accent)]" /> Skills
        </h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <span key={s.id} className="text-xs font-semibold text-[var(--accent-dark)] bg-[var(--accent-softer)] rounded-md px-2.5 py-1">
              {s.name}
            </span>
          ))}
        </div>
      </section>
    ),
  };

  return (
    <div className="w-full bg-white text-gray-900 px-12 py-10" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Inter', sans-serif"), ...accentVars(data.accentColor, "#0d9488", data.accentGradient) }}>
      <h1 className="text-5xl font-light tracking-tight">
        {nameParts.slice(0, -1).join(" ")} <b className="font-extrabold">{nameParts.slice(-1)}</b>
      </h1>
      {p.jobTitle && <p className="mt-2 text-xs font-bold tracking-[0.3em] uppercase text-[var(--accent)]">{p.jobTitle}</p>}

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-600">
        {p.email && <span><b className="text-gray-900">Email</b> {p.email}</span>}
        {p.phone && <span><b className="text-gray-900">Phone</b> {p.phone}</span>}
        {p.location && <span><b className="text-gray-900">Location</b> {p.location}</span>}
        {p.website && <span><b className="text-gray-900">Web</b> {p.website}</span>}
      </div>

      <div className="h-px bg-gray-200 mt-5 mb-6" />

      {resolveSectionOrder(data.sectionOrder).map((key) => sections[key])}
    </div>
  );
}
