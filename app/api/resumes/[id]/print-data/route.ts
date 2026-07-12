import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { hasEntitlement } from "@/lib/subscription";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  const entitled = await hasEntitlement(session.user.id, id);
  if (!entitled) {
    return NextResponse.json({ error: "Payment required" }, { status: 402 });
  }
  const resume = await prisma.resume.findFirst({
    where: { id, userId: session.user.id },
  });

  if (!resume) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json({
    template: resume.template,
    data: resume.data,
    title: resume.title,
  });
}
