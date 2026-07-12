import { ResumeData } from "@/types/resume";
import { formatDate } from "@/lib/utils";

interface Props {
  data: ResumeData;
}

const LEVEL_WIDTH: Record<string, string> = {
  Beginner: "35%",
  Intermediate: "60%",
  Advanced: "85%",
  Expert: "100%",
};

export function PremiumSidebarTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;
  const initials = (p.fullName || "Your Name")
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="w-full bg-white font-sans text-gray-900 flex min-h-[1056px]" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Sidebar */}
      <aside className="w-[280px] bg-gray-900 text-gray-100 px-6 py-8 flex flex-col gap-6">
        <div className="w-20 h-20 rounded-full bg-purple-500 flex items-center justify-center text-xl font-bold text-white mx-auto">
          {initials}
        </div>

        <div className="text-center">
          <h1 className="text-lg font-bold">{p.fullName || "Your Name"}</h1>
          {p.jobTitle && <p className="text-purple-300 text-sm mt-0.5">{p.jobTitle}</p>}
        </div>

        <section>
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-purple-300 border-b border-gray-700 pb-1 mb-2">
            Contact
          </h2>
          <div className="space-y-1 text-xs text-gray-300 break-words">
            {p.email && <p>{p.email}</p>}
            {p.phone && <p>{p.phone}</p>}
            {p.location && <p>{p.location}</p>}
            {p.linkedin && <p>{p.linkedin}</p>}
            {p.website && <p>{p.website}</p>}
            {p.github && <p>{p.github}</p>}
          </div>
        </section>

        {skills.length > 0 && (
          <section>
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-purple-300 border-b border-gray-700 pb-1 mb-3">
              Skills
            </h2>
            <div className="space-y-2.5">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <p className="text-xs text-gray-200 mb-1">{skill.name}</p>
                  <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-purple-400 rounded-full"
                      style={{ width: skill.level ? LEVEL_WIDTH[skill.level] : "70%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-purple-300 border-b border-gray-700 pb-1 mb-2">
              Education
            </h2>
            <div className="space-y-2.5">
              {education.map((edu) => (
                <div key={edu.id} className="text-xs">
                  <p className="font-semibold text-gray-100">{edu.degree}</p>
                  <p className="text-gray-400">{edu.institution}</p>
                  <p className="text-gray-500 mt-0.5">
                    {formatDate(edu.startDate)} – {edu.current ? "Present" : formatDate(edu.endDate)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </aside>

      {/* Main content */}
      <div className="flex-1 px-8 py-8 space-y-6">
        {summary && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b-2 border-purple-500 pb-1 mb-3 inline-block">
              Profile
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
          </section>
        )}

        {workExperience.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 border-b-2 border-purple-500 pb-1 mb-3 inline-block">
              Experience
            </h2>
            <div className="space-y-4">
              {workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-sm">{exp.position}</h3>
                      <p className="text-purple-600 text-sm">{exp.company}{exp.location ? ` · ${exp.location}` : ""}</p>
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
      </div>
    </div>
  );
}
