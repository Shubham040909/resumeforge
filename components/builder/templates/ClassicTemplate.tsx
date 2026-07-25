import { ResumeData } from "@/types/resume";
import { formatDate, resolveSectionOrder } from "@/lib/utils";
import { accentVars } from "@/lib/accentColors";
import { resolveFontFamily } from "@/lib/fonts";

interface Props {
  data: ResumeData;
}

export function ClassicTemplate({ data }: Props) {
  const { personalInfo: p, workExperience, education, skills, summary } = data;

  const sections: Record<string, React.ReactNode> = {
    summary: summary && (
      <section key="summary">
        <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-400 pb-0.5 mb-2">
          Objective
        </h2>
        <p className="text-sm leading-relaxed text-gray-700 italic">{summary}</p>
      </section>
    ),
    experience: workExperience.length > 0 && (
      <section key="experience">
        <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-400 pb-0.5 mb-2">
          Professional Experience
        </h2>
        <div className="space-y-4">
          {workExperience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-sm">{exp.position}</h3>
                <span className="text-xs text-gray-500">
                  {formatDate(exp.startDate)} – {exp.current ? "Present" : formatDate(exp.endDate)}
                </span>
              </div>
              <p className="text-sm italic text-gray-600">{exp.company}{exp.location ? `, ${exp.location}` : ""}</p>
              {exp.description && (
                <p className="mt-1 text-xs leading-relaxed text-gray-700 whitespace-pre-line">{exp.description}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    ),
    education: education.length > 0 && (
      <section key="education">
        <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-400 pb-0.5 mb-2">
          Education
        </h2>
        <div className="space-y-3">
          {education.map((edu) => (
            <div key={edu.id} className="flex justify-between">
              <div>
                <h3 className="font-bold text-sm">{edu.degree} in {edu.field}</h3>
                <p className="text-sm italic text-gray-600">{edu.institution}{edu.location ? `, ${edu.location}` : ""}</p>
                {edu.gpa && <p className="text-xs text-gray-500">{edu.gpa}</p>}
              </div>
              <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                {formatDate(edu.startDate)} – {edu.current ? "Present" : formatDate(edu.endDate)}
              </span>
            </div>
          ))}
        </div>
      </section>
    ),
    skills: skills.length > 0 && (
      <section key="skills">
        <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-400 pb-0.5 mb-2">
          Skills
        </h2>
        <p className="text-sm text-gray-700">{skills.map((s) => s.name).join(" · ")}</p>
      </section>
    ),
  };

  return (
    <div className="w-full bg-white font-serif text-gray-900" style={{ fontFamily: resolveFontFamily(data.fontFamily, "Georgia, serif"), ...accentVars(data.accentColor, "#111827", data.accentGradient) }}>
      {/* Header — deliberately monochrome; the accent shows only as a thin rule under the contact line */}
      <div className="border-b-2 border-gray-800 px-8 py-6 text-center">
        <h1 className="text-3xl font-bold uppercase tracking-widest">{p.fullName || "Your Name"}</h1>
        {p.jobTitle && <p className="mt-1 text-base text-gray-600 italic">{p.jobTitle}</p>}
        <div className="mt-2 flex justify-center flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
          {p.linkedin && <span>{p.linkedin}</span>}
          {p.website && <span>{p.website}</span>}
        </div>
        <div className="mt-3 w-10 h-[3px] bg-[var(--accent)] mx-auto" />
      </div>

      <div className="px-8 py-5 space-y-5">
        {resolveSectionOrder(data.sectionOrder).map((key) => sections[key])}
      </div>
    </div>
  );
}
