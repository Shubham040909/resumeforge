export const PRICING = {
  currency: "INR",
  oneTime: {
    amountPaise: 4900,
    display: "₹49",
  },
  subscription: {
    monthly: {
      amountPaise: 19900,
      display: "₹199",
      razorpayPlanId: process.env.RAZORPAY_PLAN_ID_MONTHLY ?? "",
    },
    yearly: {
      amountPaise: 143200,
      display: "₹1,432",
      razorpayPlanId: process.env.RAZORPAY_PLAN_ID_YEARLY ?? "",
      badge: "Save 40%",
    },
  },
} as const;

export type SubscriptionPlan = keyof typeof PRICING.subscription;
