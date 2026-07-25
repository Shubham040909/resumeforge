import { ResumeData } from "@/types/resume";
import { formatDate, resolveSectionOrder } from "@/lib/utils";
import { accentVars } from "@/lib/accentColors";
import { resolveFontFamily } from "@/lib/fonts";

interface Props {
  data: ResumeData;
}

export function HeaderBannerTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;

  const sections: Record<string, React.ReactNode> = {
    summary: summary && (
      <section key="summary">
        <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-900 mb-2">
          <span className="w-4 h-0.5 bg-[var(--accent)] inline-block" /> Profile
        </h2>
        <p className="text-xs leading-relaxed text-gray-600">{summary}</p>
      </section>
    ),
    experience: workExperience.length > 0 && (
      <section key="experience">
        <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-900 mb-3">
          <span className="w-4 h-0.5 bg-[var(--accent)] inline-block" /> Experience
        </h2>
        <div className="space-y-4">
          {workExperience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline gap-3">
                <h3 className="font-bold text-sm text-gray-900">{exp.position}</h3>
                <span className="text-[10px] text-gray-500 whitespace-nowrap">
                  {formatDate(exp.startDate)} — {exp.current ? "Present" : formatDate(exp.endDate)}
                </span>
              </div>
              <p className="text-xs font-semibold text-gray-500 mb-1">{exp.company}</p>
              {exp.description && (
                <p className="text-xs leading-relaxed text-gray-600 whitespace-pre-line">{exp.description}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    ),
    skills: skills.length > 0 && (
      <section key="skills">
        <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-900 mb-2.5">
          <span className="w-4 h-0.5 bg-[var(--accent)] inline-block" /> Skills
        </h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <span key={s.id} className="text-[11px] font-semibold text-[var(--accent-dark)] bg-[var(--accent-softer)] border border-[var(--accent-border)] rounded-md px-2.5 py-1">
              {s.name}
            </span>
          ))}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education">
        <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-900 mb-2.5">
          <span className="w-4 h-0.5 bg-[var(--accent)] inline-block" /> Education
        </h2>
        <div className="space-y-2.5">
          {education.map((edu) => (
            <div key={edu.id} className="text-xs">
              <p className="font-bold text-gray-900">{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
              <p className="text-gray-500">{edu.institution} · {formatDate(edu.startDate)} — {edu.current ? "Present" : formatDate(edu.endDate)}</p>
            </div>
          ))}
        </div>
      </section>
    ),
  };

  return (
    <div className="w-full bg-white text-gray-900" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Inter', sans-serif"), ...accentVars(data.accentColor, "#f59e0b", data.accentGradient) }}>
      <div
        className="px-10 py-9 text-white"
        style={{ background: "linear-gradient(115deg, #0f172a, var(--accent-dark))" }}
      >
        <h1 className="text-4xl font-extrabold tracking-tight">
          {p.fullName ? (
            <>
              {p.fullName.split(" ").slice(0, -1).join(" ")}{" "}
              <span className="text-[var(--accent)]">{p.fullName.split(" ").slice(-1)}</span>
            </>
          ) : (
            "Your Name"
          )}
        </h1>
        {p.jobTitle && <p className="mt-2 text-xs font-semibold tracking-[0.3em] uppercase text-gray-300">{p.jobTitle}</p>}

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-gray-300">
          {p.phone && <span>☎ {p.phone}</span>}
          {p.email && <span>✉ {p.email}</span>}
          {p.location && <span>⚲ {p.location}</span>}
          {p.linkedin && <span>in {p.linkedin}</span>}
        </div>
      </div>

      <div className="px-10 py-8 space-y-6">
        {resolveSectionOrder(data.sectionOrder).map((key) => sections[key])}
      </div>
    </div>
  );
}
