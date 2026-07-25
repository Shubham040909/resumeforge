import { ResumeData } from "@/types/resume";
import { formatDate, resolveSectionOrder } from "@/lib/utils";
import { accentVars } from "@/lib/accentColors";
import { resolveFontFamily } from "@/lib/fonts";

interface Props {
  data: ResumeData;
}

const LEVEL_DOTS: Record<string, number> = {
  Beginner: 2,
  Intermediate: 3,
  Advanced: 4,
  Expert: 5,
};

export function DiagonalSplitTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;

  // Skills live in the fixed diagonal side panel (as skill-dot bars alongside
  // contact info), so only the main column's sections respect the drag order.
  const mainSections: Record<string, React.ReactNode> = {
    summary: summary && (
      <section key="summary">
        <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--accent)] mb-2">Profile</h2>
        <p className="text-xs leading-relaxed text-gray-600">{summary}</p>
      </section>
    ),
    experience: workExperience.length > 0 && (
      <section key="experience">
        <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--accent)] mb-3">Experience</h2>
        <div className="space-y-3">
          {workExperience.map((exp) => (
            <div key={exp.id} className="border-l-2 border-[var(--accent-border)] pl-3 py-0.5">
              <div className="flex justify-between items-baseline gap-2">
                <h3 className="font-bold text-sm text-gray-900">{exp.position}</h3>
                <span className="text-[10px] text-gray-500 whitespace-nowrap">
                  {formatDate(exp.startDate)} – {exp.current ? "Now" : formatDate(exp.endDate)}
                </span>
              </div>
              <p className="text-xs font-semibold text-gray-500">{exp.company}</p>
              {exp.description && (
                <p className="mt-1 text-xs leading-relaxed text-gray-600 whitespace-pre-line">{exp.description}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education">
        <h2 className="text-xs font-bold uppercase tracking-widest text-[var(--accent)] mb-2">Education</h2>
        <div className="space-y-2">
          {education.map((edu) => (
            <div key={edu.id} className="text-xs">
              <p className="font-bold text-gray-900">{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
              <p className="text-gray-500">{edu.institution} · {formatDate(edu.startDate)} – {edu.current ? "Present" : formatDate(edu.endDate)}</p>
            </div>
          ))}
        </div>
      </section>
    ),
  };

  return (
    <div className="relative w-full min-h-[1056px] bg-white text-gray-900 overflow-hidden" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Inter', sans-serif"), ...accentVars(data.accentColor, "#7c3aed", data.accentGradient) }}>
      <div style={{ width: "476px" }} className="px-9 py-9 space-y-6">
        {resolveSectionOrder(data.sectionOrder)
          .filter((k) => k === "summary" || k === "experience" || k === "education")
          .map((key) => mainSections[key])}
      </div>

      <div
        className="absolute top-0 right-0 h-full"
        style={{
          width: "340px",
          clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0 100%)",
          background: "linear-gradient(165deg, var(--accent), var(--accent-to))",
        }}
      >
        <div className="pl-16 pr-8 py-9 h-full flex flex-col text-white">
          <h1 className="text-3xl font-extrabold leading-tight">{p.fullName || "Your Name"}</h1>
          {p.jobTitle && <p className="mt-1.5 text-[11px] font-bold uppercase tracking-widest text-white/85">{p.jobTitle}</p>}

          <div className="mt-7">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-white/70 mb-2">Contact</h2>
            <div className="space-y-1.5 text-xs text-white/90 break-words">
              {p.phone && <p>{p.phone}</p>}
              {p.email && <p>{p.email}</p>}
              {p.location && <p>{p.location}</p>}
              {p.linkedin && <p>{p.linkedin}</p>}
            </div>
          </div>

          {skills.length > 0 && (
            <div className="mt-7">
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-white/70 mb-2.5">Core Skills</h2>
              <div className="space-y-2.5">
                {skills.map((s) => {
                  const filled = s.level ? LEVEL_DOTS[s.level] : 3;
                  return (
                    <div key={s.id}>
                      <p className="text-xs text-white/90 mb-1">{s.name}</p>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={`w-2 h-2 rounded-full ${i < filled ? "bg-[var(--accent-border)]" : "bg-white/20"}`}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
