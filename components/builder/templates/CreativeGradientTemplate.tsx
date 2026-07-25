import { ResumeData } from "@/types/resume";
import { formatDate, resolveSectionOrder } from "@/lib/utils";
import { accentVars } from "@/lib/accentColors";
import { resolveFontFamily } from "@/lib/fonts";

interface Props {
  data: ResumeData;
}

const LEVEL_PERCENT: Record<string, number> = {
  Beginner: 45,
  Intermediate: 65,
  Advanced: 85,
  Expert: 95,
};

function SkillRing({ name, percent }: { name: string; percent: number }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className="relative w-16 h-16 rounded-full flex items-center justify-center"
        style={{ background: `conic-gradient(var(--accent) ${percent}%, var(--accent-softer) ${percent}%)` }}
      >
        <div className="absolute inset-[5px] rounded-full bg-white flex items-center justify-center text-sm font-bold text-gray-800">
          {percent}
        </div>
      </div>
      <span className="text-[10px] font-medium text-gray-700 text-center">{name}</span>
    </div>
  );
}

export function CreativeGradientTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;
  const ringSkills = skills.slice(0, 4);
  const tagSkills = skills.slice(4);

  return (
    <div className="w-full bg-white text-gray-900" style={{ fontFamily: resolveFontFamily(data.fontFamily, "'Inter', sans-serif"), ...accentVars(data.accentColor, "#6d28d9", data.accentGradient) }}>
      <div
        className="relative px-10 pt-9 pb-12 text-white"
        style={{
          background: "linear-gradient(115deg, var(--accent), var(--accent-to))",
          borderBottomLeftRadius: "50% 24px",
          borderBottomRightRadius: "50% 24px",
        }}
      >
        <div className="flex justify-between items-start gap-6">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">{p.fullName || "Your Name"}</h1>
            {p.jobTitle && (
              <p className="mt-1 text-xs font-semibold tracking-[0.3em] uppercase text-white/80">{p.jobTitle}</p>
            )}
          </div>
          <div className="text-xs text-white/80 text-right space-y-0.5 whitespace-nowrap">
            {p.email && <p>{p.email}</p>}
            {p.phone && <p>{p.phone}</p>}
            {(p.location || p.website) && (
              <p>{[p.location, p.website].filter(Boolean).join(" · ")}</p>
            )}
          </div>
        </div>
      </div>

      <div className="px-10 pt-6 pb-8 grid grid-cols-[1.5fr_1fr] gap-8">
        <div className="space-y-6">
          {/* Right column (skills/education) is a decorative ring+tag layout that
              doesn't map cleanly to a relocatable block, so only this left
              column's summary/experience respect the user's drag order. */}
          {resolveSectionOrder(data.sectionOrder)
            .filter((k) => k === "summary" || k === "experience")
            .map((key) =>
              key === "experience" ? (
                workExperience.length > 0 && (
                  <section key="experience">
                    <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--accent-dark)] mb-3">
                      <span className="w-4 h-4 rounded bg-gradient-to-br from-[var(--accent)] to-[var(--accent-dark)] inline-block rotate-45" />
                      Experience
                    </h2>
                    <div className="space-y-3">
                      {workExperience.map((exp) => (
                        <div key={exp.id} className="rounded-lg border border-gray-200 p-3.5">
                          <div className="flex justify-between items-baseline gap-3">
                            <h3 className="font-bold text-sm text-gray-900">{exp.position}</h3>
                            <span className="text-[10px] font-semibold text-[var(--accent)] bg-[var(--accent-softer)] px-2 py-0.5 rounded-full whitespace-nowrap">
                              {formatDate(exp.startDate)} – {exp.current ? "Now" : formatDate(exp.endDate)}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-gray-500 mt-0.5">{exp.company}</p>
                          {exp.description && (
                            <p className="mt-1.5 text-xs leading-relaxed text-gray-600 whitespace-pre-line">{exp.description}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )
              ) : (
                summary && (
                  <section key="summary">
                    <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--accent-dark)] mb-2">
                      <span className="w-4 h-4 rounded bg-gradient-to-br from-[var(--accent)] to-[var(--accent-dark)] inline-block rotate-45" />
                      Profile
                    </h2>
                    <p className="text-xs leading-relaxed text-gray-600">{summary}</p>
                  </section>
                )
              )
            )}
        </div>

        <div className="space-y-6">
          {ringSkills.length > 0 && (
            <section>
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--accent-dark)] mb-3">
                <span className="w-4 h-4 rounded bg-gradient-to-br from-[var(--accent)] to-[var(--accent-dark)] inline-block rotate-45" />
                Skills
              </h2>
              <div className="grid grid-cols-2 gap-y-4">
                {ringSkills.map((s) => (
                  <SkillRing key={s.id} name={s.name} percent={s.level ? LEVEL_PERCENT[s.level] : 75} />
                ))}
              </div>
            </section>
          )}

          {tagSkills.length > 0 && (
            <section>
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--accent-dark)] mb-2">
                <span className="w-4 h-4 rounded bg-gradient-to-br from-[var(--accent)] to-[var(--accent-dark)] inline-block rotate-45" />
                Tools
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {tagSkills.map((s) => (
                  <span
                    key={s.id}
                    className="text-[10px] font-semibold text-white px-2.5 py-1 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-dark)]"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--accent-dark)] mb-2">
                <span className="w-4 h-4 rounded bg-gradient-to-br from-[var(--accent)] to-[var(--accent-dark)] inline-block rotate-45" />
                Education
              </h2>
              <div className="space-y-2">
                {education.map((edu) => (
                  <div key={edu.id} className="text-xs">
                    <p className="font-bold text-gray-900">{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</p>
                    <p className="text-gray-500">{edu.institution} · {formatDate(edu.startDate)} – {edu.current ? "Present" : formatDate(edu.endDate)}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
