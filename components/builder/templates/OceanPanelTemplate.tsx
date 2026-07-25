import { ResumeData } from "@/types/resume";
import { formatDate, resolveSectionOrder } from "@/lib/utils";
import { accentVars } from "@/lib/accentColors";
import { resolveFontFamily } from "@/lib/fonts";

interface Props {
  data: ResumeData;
}

const LEVEL_WIDTH: Record<string, string> = {
  Beginner: "40%",
  Intermediate: "65%",
  Advanced: "85%",
  Expert: "100%",
};

export function OceanPanelTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;

  // Sidebar (contact + skills) stays fixed; main column sections respect drag order.
  const mainSections: Record<string, React.ReactNode> = {
    summary: summary && (
      <section key="summary" className="mb-6">
        <h2 className="flex items-baseline gap-3 text-lg font-bold text-[var(--accent-dark)] mb-2" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Georgia', serif") }}>
          Profile <span className="flex-1 h-px bg-gray-200" />
        </h2>
        <p className="text-sm leading-relaxed text-gray-600">{summary}</p>
      </section>
    ),
    experience: workExperience.length > 0 && (
      <section key="experience" className="mb-6">
        <h2 className="flex items-baseline gap-3 text-lg font-bold text-[var(--accent-dark)] mb-4" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Georgia', serif") }}>
          Experience <span className="flex-1 h-px bg-gray-200" />
        </h2>
        <div className="relative pl-5 space-y-5 before:absolute before:left-[3px] before:top-1 before:bottom-1 before:w-px before:bg-gray-200">
          {workExperience.map((exp) => (
            <div key={exp.id} className="relative">
              <span className="absolute -left-5 top-1 w-2 h-2 rounded-full bg-[var(--accent)]" />
              <div className="flex justify-between items-baseline gap-3">
                <h3 className="font-bold text-sm text-gray-900">{exp.position}</h3>
                <span className="text-[10px] text-gray-400 whitespace-nowrap">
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
    education: education.length > 0 && (
      <section key="education">
        <h2 className="flex items-baseline gap-3 text-lg font-bold text-[var(--accent-dark)] mb-3" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Georgia', serif") }}>
          Education <span className="flex-1 h-px bg-gray-200" />
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {education.map((edu) => (
            <div key={edu.id} className="text-xs">
              <p className="font-bold text-sm text-gray-900">{edu.degree}{edu.field ? `, ${edu.field}` : ""}</p>
              <p className="text-gray-500">{edu.institution} · {formatDate(edu.startDate)} — {edu.current ? "Present" : formatDate(edu.endDate)}</p>
            </div>
          ))}
        </div>
      </section>
    ),
  };

  return (
    <div className="w-full bg-white text-gray-900 flex min-h-[1056px]" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Inter', sans-serif"), ...accentVars(data.accentColor, "#0f7490", data.accentGradient) }}>
      <aside
        className="w-[280px] px-7 py-9 text-white flex flex-col gap-7"
        style={{ background: "linear-gradient(160deg, var(--accent), var(--accent-to))" }}
      >
        <div>
          <h1 className="text-3xl leading-tight" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Georgia', serif") }}>{p.fullName || "Your Name"}</h1>
          {p.jobTitle && <p className="mt-2 text-[10px] font-bold tracking-[0.25em] uppercase text-white/85">{p.jobTitle}</p>}
        </div>

        <section>
          <h3 className="text-[10px] font-bold tracking-[0.25em] uppercase text-white/75 mb-2.5 pb-1.5 border-b border-white/20">Contact</h3>
          <div className="space-y-2 text-xs text-white/90 break-words">
            {p.phone && <div><p className="text-[9px] uppercase text-white/60">Phone</p>{p.phone}</div>}
            {p.email && <div><p className="text-[9px] uppercase text-white/60">Email</p>{p.email}</div>}
            {p.location && <div><p className="text-[9px] uppercase text-white/60">Location</p>{p.location}</div>}
            {p.linkedin && <div><p className="text-[9px] uppercase text-white/60">LinkedIn</p>{p.linkedin}</div>}
          </div>
        </section>

        {skills.length > 0 && (
          <section>
            <h3 className="text-[10px] font-bold tracking-[0.25em] uppercase text-white/75 mb-2.5 pb-1.5 border-b border-white/20">Skills</h3>
            <div className="space-y-3">
              {skills.map((s) => (
                <div key={s.id}>
                  <p className="text-xs mb-1">{s.name}</p>
                  <div className="h-1.5 bg-white/15 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white/70 rounded-full"
                      style={{ width: s.level ? LEVEL_WIDTH[s.level] : "70%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </aside>

      <div className="flex-1 px-9 py-9">
        {resolveSectionOrder(data.sectionOrder)
          .filter((k) => k === "summary" || k === "experience" || k === "education")
          .map((key) => mainSections[key])}
      </div>
    </div>
  );
}
