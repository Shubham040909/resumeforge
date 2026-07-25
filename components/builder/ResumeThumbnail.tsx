import { TemplateRenderer } from "./ResumePreview";
import { ResumeTemplate, ResumeData } from "@/types/resume";

interface Props {
  template: ResumeTemplate;
  data: ResumeData;
  /** Rendered height of the thumbnail frame in pixels; width scales to the resume's 816:1056 aspect ratio. */
  height?: number;
  className?: string;
}

const PAGE_WIDTH = 816;
const PAGE_HEIGHT = 1056;

/** A real, scaled-down render of a resume template — used anywhere we need a
 * true-to-life thumbnail instead of a fake CSS-bar placeholder. */
export function ResumeThumbnail({ template, data, height = 200, className }: Props) {
  const scale = height / PAGE_HEIGHT;
  const width = PAGE_WIDTH * scale;

  return (
    <div className={className} style={{ width, height, overflow: "hidden", position: "relative" }}>
      <div
        style={{
          width: PAGE_WIDTH,
          height: PAGE_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          background: "white",
        }}
      >
        <TemplateRenderer template={template} data={data} />
      </div>
    </div>
  );
}
