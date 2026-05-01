import { ResumeData } from "@/types/resume";
import { formatDate } from "@/lib/utils";

interface Props {
  data: ResumeData;
}

export function ModernTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;

  return (
    <div className="w-full bg-white font-sans text-gray-900" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Header */}
      <div className="bg-indigo-700 px-8 py-8 text-white">
        <h1 className="text-3xl font-bold tracking-tight">{p.fullName || "Your Name"}</h1>
        {p.jobTitle && <p className="mt-1 text-indigo-200 text-lg">{p.jobTitle}</p>}
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-indigo-100">
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
          {p.linkedin && <span>{p.linkedin}</span>}
          {p.website && <span>{p.website}</span>}
        </div>
      </div>

      <div className="px-8 py-6 space-y-6">
        {/* Summary */}
        {summary && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 border-b border-indigo-100 pb-1 mb-3">
              Professional Summary
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
          </section>
        )}

        {/* Experience */}
        {workExperience.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 border-b border-indigo-100 pb-1 mb-3">
              Work Experience
            </h2>
            <div className="space-y-4">
              {workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-sm">{exp.position}</h3>
                      <p className="text-indigo-600 text-sm">{exp.company}{exp.location ? ` · ${exp.location}` : ""}</p>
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
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 border-b border-indigo-100 pb-1 mb-3">
              Education
            </h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id} className="flex justify-between">
                  <div>
                    <h3 className="font-semibold text-sm">{edu.degree} in {edu.field}</h3>
                    <p className="text-sm text-gray-600">{edu.institution}{edu.location ? ` · ${edu.location}` : ""}</p>
                    {edu.gpa && <p className="text-xs text-gray-500">GPA: {edu.gpa}</p>}
                  </div>
                  <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                    {formatDate(edu.startDate)} – {edu.current ? "Present" : formatDate(edu.endDate)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 border-b border-indigo-100 pb-1 mb-3">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
