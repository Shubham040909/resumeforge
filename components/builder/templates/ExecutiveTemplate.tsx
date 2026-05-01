import { ResumeData } from "@/types/resume";
import { formatDate } from "@/lib/utils";

interface Props {
  data: ResumeData;
}

export function ExecutiveTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;

  return (
    <div className="w-full bg-white text-gray-900" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
      {/* Gold top border */}
      <div className="h-1.5 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600" />

      <div className="px-10 pt-7 pb-8">
        {/* Header */}
        <div className="text-center mb-6 pb-5 border-b border-gray-300">
          <h1 className="text-3xl font-bold tracking-wide uppercase text-gray-800">{p.fullName || "Your Name"}</h1>
          {p.jobTitle && <p className="mt-1 text-base tracking-widest text-amber-700 uppercase text-xs font-semibold">{p.jobTitle}</p>}
          <div className="mt-3 flex justify-center flex-wrap gap-x-5 text-xs text-gray-500">
            {p.email && <span>{p.email}</span>}
            {p.phone && <span>·</span>}
            {p.phone && <span>{p.phone}</span>}
            {p.location && <span>·</span>}
            {p.location && <span>{p.location}</span>}
            {p.linkedin && <span>·</span>}
            {p.linkedin && <span>{p.linkedin}</span>}
          </div>
        </div>

        <div className="space-y-5">
          {summary && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-amber-700 mb-2">Executive Summary</h2>
              <p className="text-sm leading-relaxed text-gray-700 border-l-4 border-amber-200 pl-3">{summary}</p>
            </section>
          )}

          {workExperience.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-amber-700 mb-3">Career History</h2>
              <div className="space-y-4">
                {workExperience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline border-b border-dotted border-gray-300 pb-0.5 mb-1">
                      <div>
                        <span className="font-bold text-sm">{exp.position}</span>
                        <span className="text-gray-500 text-sm"> — </span>
                        <span className="text-sm italic text-gray-600">{exp.company}{exp.location ? `, ${exp.location}` : ""}</span>
                      </div>
                      <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                        {formatDate(exp.startDate)} – {exp.current ? "Present" : formatDate(exp.endDate)}
                      </span>
                    </div>
                    {exp.description && (
                      <p className="text-xs leading-relaxed text-gray-600 whitespace-pre-line">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="grid grid-cols-2 gap-6">
            {education.length > 0 && (
              <section>
                <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-amber-700 mb-2">Education</h2>
                <div className="space-y-2">
                  {education.map((edu) => (
                    <div key={edu.id}>
                      <h3 className="text-sm font-bold">{edu.degree} in {edu.field}</h3>
                      <p className="text-xs italic text-gray-600">{edu.institution}</p>
                      <p className="text-xs text-gray-400">
                        {formatDate(edu.startDate)} – {edu.current ? "Present" : formatDate(edu.endDate)}
                        {edu.gpa ? ` · GPA: ${edu.gpa}` : ""}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {skills.length > 0 && (
              <section>
                <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-amber-700 mb-2">Core Competencies</h2>
                <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                  {skills.map((skill) => (
                    <div key={skill.id} className="text-xs text-gray-700 flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-amber-500 flex-shrink-0" />
                      {skill.name}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      <div className="h-1 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600" />
    </div>
  );
}
