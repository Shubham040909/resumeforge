import { prisma } from "@/lib/prisma";

export async function hasActiveSubscription(userId: string): Promise<boolean> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { subscriptionStatus: true, subscriptionExpiry: true },
  });

  if (!user) return false;
  if (user.subscriptionStatus !== "active" && user.subscriptionStatus !== "canceled") return false;
  if (!user.subscriptionExpiry) return false;
  return user.subscriptionExpiry.getTime() > Date.now();
}

export async function hasPurchasedResume(userId: string, resumeId: string): Promise<boolean> {
  const purchase = await prisma.purchase.findFirst({ where: { userId, resumeId } });
  return purchase !== null;
}

export async function hasEntitlement(userId: string, resumeId?: string): Promise<boolean> {
  if (await hasActiveSubscription(userId)) return true;
  if (resumeId && (await hasPurchasedResume(userId, resumeId))) return true;
  return false;
}
