import { NextResponse } from "next/server";
import { generateCoverLetter } from "@/lib/anthropic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const content = await generateCoverLetter({
      name: body.name || "Applicant",
      jobTitle: body.jobTitle || "the position",
      company: body.company || "your company",
      experience: body.experience || [],
      skills: body.skills || [],
      summary: body.summary || "",
    });
    return NextResponse.json({ content });
  } catch (err) {
    console.error("AI cover letter error:", err);
    return NextResponse.json({ error: "Failed to generate cover letter" }, { status: 500 });
  }
}
