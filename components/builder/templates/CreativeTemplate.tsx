import { ResumeData } from "@/types/resume";
import { formatDate } from "@/lib/utils";

interface Props {
  data: ResumeData;
}

export function CreativeTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;

  return (
    <div className="w-full bg-white flex text-gray-900" style={{ fontFamily: "'Inter', sans-serif", minHeight: "11in" }}>
      {/* Left sidebar */}
      <div className="w-2/5 bg-slate-800 text-white px-5 py-8 flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold leading-tight">{p.fullName || "Your Name"}</h1>
          {p.jobTitle && (
            <p className="mt-1 text-sm text-amber-400 font-medium uppercase tracking-wider">{p.jobTitle}</p>
          )}
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Contact</h2>
          <div className="space-y-1.5 text-xs text-slate-300">
            {p.email && <div>{p.email}</div>}
            {p.phone && <div>{p.phone}</div>}
            {p.location && <div>{p.location}</div>}
            {p.linkedin && <div>{p.linkedin}</div>}
            {p.website && <div>{p.website}</div>}
          </div>
        </div>

        {skills.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Skills</h2>
            <div className="space-y-1.5">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <div className="flex justify-between text-xs mb-0.5">
                    <span className="text-slate-200">{skill.name}</span>
                  </div>
                  <div className="h-1 bg-slate-600 rounded-full">
                    <div
                      className="h-1 bg-amber-400 rounded-full"
                      style={{
                        width: skill.level === "Expert" ? "100%" : skill.level === "Advanced" ? "80%" : skill.level === "Intermediate" ? "60%" : "40%",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {education.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Education</h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="text-xs font-semibold text-white">{edu.institution}</h3>
                  <p className="text-xs text-slate-300">{edu.degree} in {edu.field}</p>
                  <p className="text-xs text-slate-400">
                    {formatDate(edu.startDate)} – {edu.current ? "Present" : formatDate(edu.endDate)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right content */}
      <div className="flex-1 px-7 py-8 space-y-6">
        {summary && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-2">About Me</h2>
            <p className="text-sm leading-relaxed text-gray-600">{summary}</p>
          </section>
        )}

        {workExperience.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-3">Experience</h2>
            <div className="space-y-4">
              {workExperience.map((exp) => (
                <div key={exp.id} className="relative pl-4 border-l-2 border-amber-200">
                  <div className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-amber-400" />
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-sm">{exp.position}</h3>
                      <p className="text-xs text-amber-600 font-medium">{exp.company}</p>
                    </div>
                    <span className="text-xs text-gray-400 whitespace-nowrap ml-2">
                      {formatDate(exp.startDate)} – {exp.current ? "Present" : formatDate(exp.endDate)}
                    </span>
                  </div>
                  {exp.description && (
                    <p className="mt-1.5 text-xs leading-relaxed text-gray-500 whitespace-pre-line">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
