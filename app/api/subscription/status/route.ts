import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { hasEntitlement } from "@/lib/subscription";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const resumeId = new URL(req.url).searchParams.get("resumeId") ?? undefined;
  const entitled = await hasEntitlement(session.user.id, resumeId);
  return NextResponse.json({ entitled });
}
