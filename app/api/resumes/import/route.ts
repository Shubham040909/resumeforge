import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { parseResumeFromText, ResumeParseError } from "@/lib/anthropic";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const formData = await req.formData();
  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const filename = file.name.toLowerCase();
  const buffer = Buffer.from(await file.arrayBuffer());

  let text: string;
  try {
    if (filename.endsWith(".pdf")) {
      const { PDFParse } = await import("pdf-parse");
      const parser = new PDFParse({ data: buffer });
      const parsed = await parser.getText();
      text = parsed.text;
      await parser.destroy();
    } else if (filename.endsWith(".docx")) {
      const mammoth = await import("mammoth");
      const parsed = await mammoth.extractRawText({ buffer });
      text = parsed.value;
    } else {
      return NextResponse.json({ error: "Unsupported file type. Please upload a PDF or DOCX." }, { status: 400 });
    }
  } catch (err) {
    console.error("[import] file read failed:", err);
    return NextResponse.json({ error: "Could not read the uploaded file." }, { status: 400 });
  }

  if (!text.trim()) {
    return NextResponse.json({ error: "No readable text found in the file." }, { status: 400 });
  }

  try {
    const data = await parseResumeFromText(text);
    return NextResponse.json({ data });
  } catch (err) {
    console.error("[import] AI extraction failed:", err);
    if (err instanceof ResumeParseError) {
      if (err.code === "auth") {
        return NextResponse.json(
          { error: "Resume import isn't configured correctly (invalid API key). Please contact support." },
          { status: 500 }
        );
      }
      if (err.code === "rate_limit") {
        return NextResponse.json(
          { error: "Too many imports right now — please try again in a minute." },
          { status: 429 }
        );
      }
    }
    return NextResponse.json({ error: "Could not extract resume details. Please try again." }, { status: 500 });
  }
}
