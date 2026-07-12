import { ResumeData } from "@/types/resume";
import { formatDate } from "@/lib/utils";

interface Props {
  data: ResumeData;
}

export function PremiumTimelineTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;

  return (
    <div className="w-full bg-white text-gray-900" style={{ fontFamily: "'Georgia', serif" }}>
      {/* Header */}
      <div className="px-10 py-10 border-b-4 border-emerald-700">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">{p.fullName || "Your Name"}</h1>
        {p.jobTitle && <p className="mt-1.5 text-emerald-700 text-lg">{p.jobTitle}</p>}
        <div
          className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-gray-500"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
          {p.linkedin && <span>{p.linkedin}</span>}
          {p.website && <span>{p.website}</span>}
        </div>
      </div>

      <div className="px-10 py-8 space-y-8" style={{ fontFamily: "'Inter', sans-serif" }}>
        {summary && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-700 mb-3">Profile</h2>
            <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
          </section>
        )}

        {workExperience.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-700 mb-4">Experience</h2>
            <div className="relative pl-6 space-y-6 border-l-2 border-emerald-100">
              {workExperience.map((exp) => (
                <div key={exp.id} className="relative">
                  <span className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-emerald-600 ring-4 ring-emerald-50" />
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-sm">{exp.position}</h3>
                      <p className="text-gray-600 text-sm">{exp.company}{exp.location ? ` · ${exp.location}` : ""}</p>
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

        {education.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-700 mb-4">Education</h2>
            <div className="relative pl-6 space-y-4 border-l-2 border-emerald-100">
              {education.map((edu) => (
                <div key={edu.id} className="relative">
                  <span className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-emerald-600 ring-4 ring-emerald-50" />
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-sm">{edu.degree} in {edu.field}</h3>
                      <p className="text-gray-600 text-sm">{edu.institution}{edu.location ? ` · ${edu.location}` : ""}</p>
                      {edu.gpa && <p className="text-xs text-gray-500">GPA: {edu.gpa}</p>}
                    </div>
                    <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                      {formatDate(edu.startDate)} – {edu.current ? "Present" : formatDate(edu.endDate)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-700 mb-3">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800"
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
