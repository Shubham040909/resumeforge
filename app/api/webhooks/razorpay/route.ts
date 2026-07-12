import crypto from "crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PRICING } from "@/lib/pricing";

async function handlePaymentCaptured(payload: any) {
  const payment = payload?.payload?.payment?.entity;
  if (!payment) return;

  const resumeId = payment.notes?.resumeId as string | undefined;
  const userId = payment.notes?.userId as string | undefined;
  if (!resumeId || !userId) return; // subscription charge, handled by subscription.* events

  await prisma.purchase.upsert({
    where: { paymentId: payment.id },
    create: {
      userId,
      resumeId,
      amount: payment.amount ?? PRICING.oneTime.amountPaise,
      paymentId: payment.id,
    },
    update: {},
  });
}

async function handleSubscriptionUpdate(payload: any, status: "active" | "canceled") {
  const entity = payload?.payload?.subscription?.entity;
  if (!entity?.id) return;

  const subscription = await prisma.subscription.findUnique({
    where: { razorpaySubscriptionId: entity.id },
  });
  if (!subscription) return;

  const subscriptionExpiry = entity.current_end ? new Date(entity.current_end * 1000) : null;

  await prisma.user.update({
    where: { id: subscription.userId },
    data: {
      subscriptionStatus: status,
      subscriptionPlan: subscription.plan,
      subscriptionExpiry,
    },
  });
}

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-razorpay-signature") ?? "";
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET ?? "";

  const expectedSignature = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  if (expectedSignature !== signature) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const payload = JSON.parse(rawBody);

  switch (payload.event) {
    case "payment.captured":
      await handlePaymentCaptured(payload);
      break;
    case "subscription.activated":
    case "subscription.charged":
      await handleSubscriptionUpdate(payload, "active");
      break;
    case "subscription.cancelled":
      await handleSubscriptionUpdate(payload, "canceled");
      break;
  }

  return NextResponse.json({ received: true });
}
