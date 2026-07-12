import { ResumeData } from "@/types/resume";
import { formatDate } from "@/lib/utils";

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

  return (
    <div className="relative w-full min-h-[1056px] bg-white text-gray-900 overflow-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div style={{ width: "476px" }} className="px-9 py-9 space-y-6">
        {summary && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-violet-700 mb-2">Profile</h2>
            <p className="text-xs leading-relaxed text-gray-600">{summary}</p>
          </section>
        )}

        {workExperience.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-violet-700 mb-3">Experience</h2>
            <div className="space-y-3">
              {workExperience.map((exp) => (
                <div key={exp.id} className="border-l-2 border-violet-200 pl-3 py-0.5">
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
        )}

        {education.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-violet-700 mb-2">Education</h2>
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

      <div
        className="absolute top-0 right-0 h-full"
        style={{
          width: "340px",
          clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0 100%)",
          background: "linear-gradient(165deg, #8b5cf6, #3b0764)",
        }}
      >
        <div className="pl-16 pr-8 py-9 h-full flex flex-col text-white">
          <h1 className="text-3xl font-extrabold leading-tight">{p.fullName || "Your Name"}</h1>
          {p.jobTitle && <p className="mt-1.5 text-[11px] font-bold uppercase tracking-widest text-violet-200">{p.jobTitle}</p>}

          <div className="mt-7">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-violet-300 mb-2">Contact</h2>
            <div className="space-y-1.5 text-xs text-violet-50 break-words">
              {p.phone && <p>{p.phone}</p>}
              {p.email && <p>{p.email}</p>}
              {p.location && <p>{p.location}</p>}
              {p.linkedin && <p>{p.linkedin}</p>}
            </div>
          </div>

          {skills.length > 0 && (
            <div className="mt-7">
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-violet-300 mb-2.5">Core Skills</h2>
              <div className="space-y-2.5">
                {skills.map((s) => {
                  const filled = s.level ? LEVEL_DOTS[s.level] : 3;
                  return (
                    <div key={s.id}>
                      <p className="text-xs text-violet-50 mb-1">{s.name}</p>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={`w-2 h-2 rounded-full ${i < filled ? "bg-violet-300" : "bg-white/20"}`}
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
