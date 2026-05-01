import Anthropic from "@anthropic-ai/sdk";

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function generateSummary(data: {
  jobTitle?: string;
  experience: { position: string; company: string; description: string }[];
  skills: string[];
}): Promise<string> {
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 512,
    system:
      "You are an expert resume writer. Write a compelling professional summary in 3-4 sentences. Be concise, impactful, and use action verbs. Return only the summary text, no labels or extra formatting.",
    messages: [
      {
        role: "user",
        content: `Write a professional resume summary for:
Job Title: ${data.jobTitle || "Professional"}
Experience: ${data.experience.map((e) => `${e.position} at ${e.company}`).join(", ")}
Skills: ${data.skills.join(", ")}
Recent work: ${data.experience[0]?.description || ""}`,
      },
    ],
  });

  const block = message.content[0];
  return block.type === "text" ? block.text : "";
}

export async function suggestSkills(data: {
  jobTitle?: string;
  experience: { position: string; description: string }[];
  currentSkills: string[];
}): Promise<string[]> {
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 256,
    system:
      "You are an expert career advisor. Suggest relevant skills based on job title and experience. Return a JSON array of skill name strings only. No explanations.",
    messages: [
      {
        role: "user",
        content: `Suggest 8-10 relevant skills for:
Job Title: ${data.jobTitle || "Professional"}
Experience: ${data.experience.map((e) => `${e.position}: ${e.description}`).join("\n")}
Current skills: ${data.currentSkills.join(", ")}

Return JSON array format: ["skill1", "skill2", ...]`,
      },
    ],
  });

  const block = message.content[0];
  if (block.type !== "text") return [];

  try {
    const match = block.text.match(/\[[\s\S]*\]/);
    return match ? JSON.parse(match[0]) : [];
  } catch {
    return [];
  }
}

export async function generateCoverLetter(data: {
  name: string;
  jobTitle: string;
  company: string;
  experience: { position: string; company: string; description: string }[];
  skills: string[];
  summary: string;
}): Promise<string> {
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system:
      "You are an expert cover letter writer. Write a compelling, personalized cover letter. Use a professional tone. Structure: opening paragraph, 2 body paragraphs highlighting achievements, closing paragraph. Return only the letter text.",
    messages: [
      {
        role: "user",
        content: `Write a cover letter for:
Applicant: ${data.name}
Applying for: ${data.jobTitle} at ${data.company}
Summary: ${data.summary}
Experience: ${data.experience.map((e) => `${e.position} at ${e.company}: ${e.description}`).join("\n")}
Skills: ${data.skills.join(", ")}`,
      },
    ],
  });

  const block = message.content[0];
  return block.type === "text" ? block.text : "";
}
