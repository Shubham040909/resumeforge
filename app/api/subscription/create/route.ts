import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getRazorpay } from "@/lib/razorpay";
import { PRICING, SubscriptionPlan } from "@/lib/pricing";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id || !session.user.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const plan: SubscriptionPlan = body.plan === "yearly" ? "yearly" : "monthly";
  const planConfig = PRICING.subscription[plan];

  if (!planConfig.razorpayPlanId) {
    return NextResponse.json({ error: "Subscription plan is not configured" }, { status: 500 });
  }

  const razorpaySubscription = await getRazorpay().subscriptions.create({
    plan_id: planConfig.razorpayPlanId,
    customer_notify: 1,
    total_count: plan === "monthly" ? 120 : 10,
    notes: { userId: session.user.id, plan },
  });

  await prisma.subscription.upsert({
    where: { userId: session.user.id },
    create: {
      userId: session.user.id,
      razorpaySubscriptionId: razorpaySubscription.id,
      plan,
    },
    update: {
      razorpaySubscriptionId: razorpaySubscription.id,
      plan,
    },
  });

  await prisma.user.update({
    where: { id: session.user.id },
    data: {
      subscriptionPlan: plan,
      subscriptionStatus: razorpaySubscription.status === "active" ? "active" : "none",
    },
  });

  return NextResponse.json({
    subscriptionId: razorpaySubscription.id,
    keyId: process.env.RAZORPAY_KEY_ID,
  });
}
