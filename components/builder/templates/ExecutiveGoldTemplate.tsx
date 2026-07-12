import { ResumeData } from "@/types/resume";
import { formatDate } from "@/lib/utils";

interface Props {
  data: ResumeData;
}

const LEVEL_WIDTH: Record<string, string> = {
  Beginner: "40%",
  Intermediate: "65%",
  Advanced: "85%",
  Expert: "100%",
};

export function ExecutiveGoldTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;
  const initials = (p.fullName || "Your Name")
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const sidebarSkills = skills.slice(0, 5);
  const strengthSkills = skills.slice(5);

  return (
    <div className="w-full bg-[#fdfcfa] text-[#2c3540] flex min-h-[1056px]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <aside className="w-[264px] bg-[#16222e] text-[#c9d2da] px-7 py-8 flex flex-col gap-7">
        <div className="w-24 h-24 mx-auto rounded-full border border-[#b48b3c] flex items-center justify-center text-2xl font-semibold text-[#b48b3c]" style={{ fontFamily: "'Georgia', serif" }}>
          {initials}
        </div>

        <section>
          <h3 className="text-[10px] font-semibold tracking-[0.3em] uppercase text-white mb-3 pb-1 border-b border-[#2f3f4f]">Contact</h3>
          <div className="space-y-2 text-xs text-[#c9d2da] break-words">
            {p.email && <p>{p.email}</p>}
            {p.phone && <p>{p.phone}</p>}
            {p.location && <p>{p.location}</p>}
            {p.website && <p>{p.website}</p>}
            {p.linkedin && <p>{p.linkedin}</p>}
          </div>
        </section>

        {sidebarSkills.length > 0 && (
          <section>
            <h3 className="text-[10px] font-semibold tracking-[0.3em] uppercase text-white mb-3 pb-1 border-b border-[#2f3f4f]">Expertise</h3>
            <div className="space-y-3">
              {sidebarSkills.map((s) => (
                <div key={s.id}>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span>{s.name}</span>
                    {s.level && <span className="text-[#7e8d9b] text-[10px]">{s.level}</span>}
                  </div>
                  <div className="h-[3px] bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: s.level ? LEVEL_WIDTH[s.level] : "70%", background: "linear-gradient(to right, #8a6a2c, #b48b3c)" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </aside>

      <div className="flex-1 px-9 py-8">
        <header>
          <h1 className="text-[27pt] font-medium leading-none text-[#16222e]" style={{ fontFamily: "'Georgia', serif" }}>
            {p.fullName ? (
              <>
                {p.fullName.split(" ").slice(0, -1).join(" ")}{" "}
                <b className="font-semibold text-[#b48b3c]">{p.fullName.split(" ").slice(-1)}</b>
              </>
            ) : (
              "Your Name"
            )}
          </h1>
          {p.jobTitle && <p className="mt-2 text-[9.5pt] font-medium tracking-[0.35em] uppercase text-[#7a8590]">{p.jobTitle}</p>}
          <div className="h-0.5 mt-5 mb-6" style={{ background: "linear-gradient(to right, #b48b3c 90px, #e6d9bf 90px)" }} />
        </header>

        {summary && <p className="text-[9.3pt] leading-relaxed text-[#2c3540] mb-7">{summary}</p>}

        {workExperience.length > 0 && (
          <section className="mb-7">
            <h2 className="text-[13pt] font-semibold text-[#16222e] mb-4" style={{ fontFamily: "'Georgia', serif" }}>Experience</h2>
            <div className="relative pl-6 space-y-5 before:absolute before:left-[3px] before:top-1 before:bottom-1 before:w-px before:bg-[#e6d9bf]">
              {workExperience.map((exp, i) => (
                <div key={exp.id} className="relative">
                  <span className={`absolute -left-6 top-1 w-2 h-2 rounded-full border-[1.5px] border-[#b48b3c] ${i === 0 ? "bg-[#b48b3c]" : "bg-[#fdfcfa]"}`} />
                  <div className="flex justify-between items-baseline gap-3">
                    <h3 className="text-[10.5pt] font-semibold text-[#16222e]">{exp.position}</h3>
                    <span className="text-[7.5pt] font-medium tracking-wider text-[#b48b3c] border border-[#e6d9bf] rounded-full px-2 py-0.5 whitespace-nowrap">
                      {formatDate(exp.startDate)} – {exp.current ? "PRESENT" : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <p className="text-[8.8pt] text-[#7a8590] font-medium my-0.5">{exp.company}{exp.location ? ` · ${exp.location}` : ""}</p>
                  {exp.description && (
                    <p className="text-[9pt] leading-relaxed text-[#2c3540] whitespace-pre-line">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-2 gap-8">
          {education.length > 0 && (
            <section>
              <h2 className="text-[13pt] font-semibold text-[#16222e] mb-3" style={{ fontFamily: "'Georgia', serif" }}>Education</h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h4 className="text-[10pt] font-semibold text-[#16222e]">{edu.degree}{edu.field ? `, ${edu.field}` : ""}</h4>
                    <p className="text-[8.8pt] text-[#7a8590]">{edu.institution}</p>
                    <p className="text-[8pt] text-[#b48b3c] tracking-wide">{formatDate(edu.startDate)} – {edu.current ? "Present" : formatDate(edu.endDate)}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {strengthSkills.length > 0 && (
            <section>
              <h2 className="text-[13pt] font-semibold text-[#16222e] mb-3" style={{ fontFamily: "'Georgia', serif" }}>Strengths</h2>
              <div className="flex flex-wrap gap-2">
                {strengthSkills.map((s) => (
                  <span key={s.id} className="text-[8pt] font-medium text-[#16222e] bg-[#f3ecdd] border border-[#e6d9bf] rounded-full px-3 py-1">
                    {s.name}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
