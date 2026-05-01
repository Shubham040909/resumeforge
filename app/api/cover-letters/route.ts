import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const letters = await prisma.coverLetter.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
  });
  return NextResponse.json(letters);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const letter = await prisma.coverLetter.create({
    data: {
      userId: session.user.id,
      title: body.title || "Untitled Cover Letter",
      content: body.content || "",
      jobTitle: body.jobTitle,
      company: body.company,
    },
  });
  return NextResponse.json(letter);
}
