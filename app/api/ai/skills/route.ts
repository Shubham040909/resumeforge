import { NextResponse } from "next/server";
import { suggestSkills } from "@/lib/anthropic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const suggestions = await suggestSkills({
      jobTitle: body.jobTitle,
      experience: body.experience || [],
      currentSkills: body.currentSkills || [],
    });
    return NextResponse.json({ suggestions });
  } catch (err) {
    console.error("AI skills error:", err);
    return NextResponse.json({ error: "Failed to suggest skills" }, { status: 500 });
  }
}
