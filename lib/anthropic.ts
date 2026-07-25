import Anthropic from "@anthropic-ai/sdk";
import { ResumeData, DEFAULT_SECTION_ORDER } from "@/types/resume";
import { generateId } from "@/lib/utils";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY ?? "" });

const RESUME_TOOL: Anthropic.Tool = {
  name: "extract_resume",
  description: "Extract structured resume data from raw resume text",
  input_schema: {
    type: "object",
    properties: {
      personalInfo: {
        type: "object",
        properties: {
          fullName: { type: "string" },
          email: { type: "string" },
          phone: { type: "string" },
          location: { type: "string" },
          website: { type: "string" },
          linkedin: { type: "string" },
          github: { type: "string" },
          jobTitle: { type: "string" },
        },
        required: ["fullName", "email", "phone", "location"],
      },
      summary: { type: "string" },
      workExperience: {
        type: "array",
        items: {
          type: "object",
          properties: {
            company: { type: "string" },
            position: { type: "string" },
            location: { type: "string" },
            startDate: { type: "string", description: "YYYY-MM format" },
            endDate: { type: "string", description: "YYYY-MM format, empty if current" },
            current: { type: "boolean" },
            description: { type: "string" },
          },
          required: ["company", "position", "startDate", "description"],
        },
      },
      education: {
        type: "array",
        items: {
          type: "object",
          properties: {
            institution: { type: "string" },
            degree: { type: "string" },
            field: { type: "string" },
            location: { type: "string" },
            startDate: { type: "string", description: "YYYY-MM format" },
            endDate: { type: "string", description: "YYYY-MM format, empty if current" },
            current: { type: "boolean" },
            gpa: { type: "string" },
          },
          required: ["institution", "degree", "field"],
        },
      },
      skills: {
        type: "array",
        items: { type: "string" },
      },
    },
    required: ["personalInfo", "summary", "workExperience", "education", "skills"],
  },
};

/** Thrown by parseResumeFromText with a `code` the API route can branch on for a specific user-facing message. */
export class ResumeParseError extends Error {
  code: "auth" | "rate_limit" | "server" | "unknown";
  constructor(code: ResumeParseError["code"], message: string) {
    super(message);
    this.code = code;
  }
}

export async function parseResumeFromText(text: string): Promise<ResumeData> {
  let message;
  try {
    message = await client.messages.create({
      model: "claude-opus-4-8",
      max_tokens: 4096,
      tools: [RESUME_TOOL],
      tool_choice: { type: "tool", name: "extract_resume" },
      messages: [
        {
          role: "user",
          content: `Extract structured resume data from the following resume text. If a field isn't present, use an empty string. Dates should be in YYYY-MM format when possible.\n\n${text}`,
        },
      ],
    });
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError) {
      throw new ResumeParseError("auth", `Anthropic API authentication failed: ${err.message}`);
    }
    if (err instanceof Anthropic.RateLimitError) {
      throw new ResumeParseError("rate_limit", `Anthropic API rate limited: ${err.message}`);
    }
    if (err instanceof Anthropic.APIError) {
      throw new ResumeParseError("server", `Anthropic API error (${err.status}): ${err.message}`);
    }
    throw new ResumeParseError("unknown", err instanceof Error ? err.message : String(err));
  }

  const toolUse = message.content.find((block) => block.type === "tool_use");
  if (!toolUse || toolUse.type !== "tool_use") {
    throw new ResumeParseError("unknown", "Model did not return the expected tool call");
  }

  const extracted = toolUse.input as {
    personalInfo: Partial<ResumeData["personalInfo"]>;
    summary: string;
    workExperience: Array<Omit<ResumeData["workExperience"][number], "id">>;
    education: Array<Omit<ResumeData["education"][number], "id">>;
    skills: string[];
  };

  return {
    personalInfo: {
      fullName: extracted.personalInfo.fullName ?? "",
      email: extracted.personalInfo.email ?? "",
      phone: extracted.personalInfo.phone ?? "",
      location: extracted.personalInfo.location ?? "",
      website: extracted.personalInfo.website ?? "",
      linkedin: extracted.personalInfo.linkedin ?? "",
      github: extracted.personalInfo.github ?? "",
      jobTitle: extracted.personalInfo.jobTitle ?? "",
    },
    summary: extracted.summary ?? "",
    workExperience: (extracted.workExperience ?? []).map((exp) => ({ ...exp, id: generateId() })),
    education: (extracted.education ?? []).map((edu) => ({ ...edu, id: generateId() })),
    skills: (extracted.skills ?? []).map((name) => ({ id: generateId(), name })),
    sectionOrder: DEFAULT_SECTION_ORDER,
  };
}

export async function generateSummary(): Promise<string> {
  return "";
}

export async function suggestSkills(): Promise<string[]> {
  return [];
}

export async function generateCoverLetter(): Promise<string> {
  return "";
}
