import { NextResponse } from "next/server";
import { generateSummary } from "@/lib/anthropic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const summary = await generateSummary({
      jobTitle: body.jobTitle,
      experience: body.experience || [],
      skills: body.skills || [],
    });
    return NextResponse.json({ summary });
  } catch (err) {
    console.error("AI summary error:", err);
    return NextResponse.json({ error: "Failed to generate summary" }, { status: 500 });
  }
}
