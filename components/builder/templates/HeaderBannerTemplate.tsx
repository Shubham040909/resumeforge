import { ResumeData } from "@/types/resume";
import { formatDate } from "@/lib/utils";

interface Props {
  data: ResumeData;
}

export function HeaderBannerTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;

  return (
    <div className="w-full bg-white text-gray-900" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div
        className="px-10 py-9 text-white"
        style={{ background: "linear-gradient(115deg, #0f172a, #92400e)" }}
      >
        <h1 className="text-4xl font-extrabold tracking-tight">
          {p.fullName ? (
            <>
              {p.fullName.split(" ").slice(0, -1).join(" ")}{" "}
              <span className="text-amber-400">{p.fullName.split(" ").slice(-1)}</span>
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

      <div className="px-10 py-8 grid grid-cols-[1.6fr_1fr] gap-8">
        <div className="space-y-6">
          {summary && (
            <section>
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-900 mb-2">
                <span className="w-4 h-0.5 bg-amber-500 inline-block" /> Profile
              </h2>
              <p className="text-xs leading-relaxed text-gray-600">{summary}</p>
            </section>
          )}

          {workExperience.length > 0 && (
            <section>
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-900 mb-3">
                <span className="w-4 h-0.5 bg-amber-500 inline-block" /> Experience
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
          )}
        </div>

        <div className="space-y-6">
          {skills.length > 0 && (
            <section>
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-900 mb-2.5">
                <span className="w-4 h-0.5 bg-amber-500 inline-block" /> Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span key={s.id} className="text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-md px-2.5 py-1">
                    {s.name}
                  </span>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-900 mb-2.5">
                <span className="w-4 h-0.5 bg-amber-500 inline-block" /> Education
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
          )}
        </div>
      </div>
    </div>
  );
}
