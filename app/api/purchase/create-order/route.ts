import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getRazorpay } from "@/lib/razorpay";
import { PRICING } from "@/lib/pricing";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const resumeId = body.resumeId as string | undefined;
  if (!resumeId) return NextResponse.json({ error: "resumeId is required" }, { status: 400 });

  const resume = await prisma.resume.findFirst({
    where: { id: resumeId, userId: session.user.id },
  });
  if (!resume) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const order = await getRazorpay().orders.create({
    amount: PRICING.oneTime.amountPaise,
    currency: PRICING.currency,
    notes: { userId: session.user.id, resumeId },
  });

  return NextResponse.json({
    orderId: order.id,
    amount: order.amount,
    keyId: process.env.RAZORPAY_KEY_ID,
  });
}
