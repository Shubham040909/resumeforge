"use client";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useSession } from "next-auth/react";
import { Check, X, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRICING, SubscriptionPlan } from "@/lib/pricing";

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, handler: (response: unknown) => void) => void;
    };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

interface Props {
  open: boolean;
  onClose: () => void;
  resumeId: string;
  onEntitled: () => void;
}

export function PricingModal({ open, onClose, resumeId, onEntitled }: Props) {
  const { data: session } = useSession();
  const [plan, setPlan] = useState<SubscriptionPlan>("monthly");
  const [loadingOneTime, setLoadingOneTime] = useState(false);
  const [loadingSub, setLoadingSub] = useState(false);
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!open || !mounted) return null;

  const prefill = {
    name: session?.user?.name ?? "",
    email: session?.user?.email ?? "",
  };

  const payOneTime = async () => {
    setError("");
    setLoadingOneTime(true);
    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        setError("Could not load payment gateway. Please check your connection and try again.");
        return;
      }

      const res = await fetch("/api/purchase/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeId }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setError(err.error || "Could not start checkout. Please try again.");
        return;
      }
      const { orderId, amount, keyId } = await res.json();

      const razorpay = new window.Razorpay({
        key: keyId,
        order_id: orderId,
        amount,
        currency: PRICING.currency,
        name: "ResumeForge",
        description: "One-time resume download",
        prefill,
        theme: { color: "#4338ca" },
        handler: async (response: unknown) => {
          const r = response as {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          };
          const verifyRes = await fetch("/api/purchase/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...r, resumeId }),
          });
          if (verifyRes.ok) {
            onEntitled();
          } else {
            setError("Payment verification failed. Please contact support if you were charged.");
          }
        },
        modal: { ondismiss: () => setLoadingOneTime(false) },
      });
      razorpay.on("payment.failed", () => {
        setError("Payment failed. Please try again.");
        setLoadingOneTime(false);
      });
      razorpay.open();
    } finally {
      setLoadingOneTime(false);
    }
  };

  const subscribe = async () => {
    setError("");
    setLoadingSub(true);
    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        setError("Could not load payment gateway. Please check your connection and try again.");
        return;
      }

      const res = await fetch("/api/subscription/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setError(err.error || "Could not start checkout. Please try again.");
        return;
      }
      const { subscriptionId, keyId } = await res.json();

      const razorpay = new window.Razorpay({
        key: keyId,
        subscription_id: subscriptionId,
        name: "ResumeForge",
        description: `ResumeForge Premium — ${PRICING.subscription[plan].display}/${plan === "monthly" ? "month" : "year"}`,
        prefill,
        theme: { color: "#4338ca" },
        handler: () => onEntitled(),
        modal: { ondismiss: () => setLoadingSub(false) },
      });
      razorpay.on("payment.failed", () => {
        setError("Payment failed. Please try again.");
        setLoadingSub(false);
      });
      razorpay.open();
    } finally {
      setLoadingSub(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative shadow-xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={20} />
        </button>

        <h2 className="text-xl font-bold text-gray-900">Unlock your download</h2>
        <p className="text-sm text-gray-500 mt-1">Choose the option that works best for you.</p>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-sm text-red-600 mt-4">
            {error}
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4 mt-5">
          {/* One-time */}
          <div className="rounded-xl border border-gray-200 p-5 flex flex-col">
            <p className="font-semibold text-gray-900">Pay once for this resume</p>
            <p className="text-xs text-gray-500 mt-1">
              Unlimited re-downloads of this resume, including future edits, forever.
            </p>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-3xl font-bold text-gray-900">{PRICING.oneTime.display}</span>
              <span className="text-sm text-gray-500">one time</span>
            </div>
            <Button
              variant="outline"
              className="w-full mt-5"
              size="lg"
              loading={loadingOneTime}
              onClick={payOneTime}
            >
              Download this resume
            </Button>
          </div>

          {/* Subscription */}
          <div className="rounded-xl border-2 border-indigo-600 p-5 flex flex-col relative">
            <span className="absolute -top-3 left-5 bg-indigo-600 text-white text-[10px] font-semibold uppercase tracking-wide px-2 py-1 rounded-full flex items-center gap-1">
              <Crown size={11} /> Best Value
            </span>

            <p className="font-semibold text-gray-900">Unlimited everything</p>
            <ul className="mt-2 space-y-1.5">
              {["Unlimited resumes, all templates", "Unlimited downloads, no watermark"].map((perk) => (
                <li key={perk} className="flex items-start gap-2 text-xs text-gray-600">
                  <Check size={14} className="text-indigo-600 mt-0.5 flex-shrink-0" />
                  {perk}
                </li>
              ))}
            </ul>

            <div className="flex gap-1 mt-4 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setPlan("monthly")}
                className={`flex-1 text-xs font-medium py-1.5 rounded-md transition-colors ${plan === "monthly" ? "bg-white shadow-sm text-gray-900" : "text-gray-500"}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setPlan("yearly")}
                className={`flex-1 text-xs font-medium py-1.5 rounded-md transition-colors ${plan === "yearly" ? "bg-white shadow-sm text-gray-900" : "text-gray-500"}`}
              >
                Yearly
              </button>
            </div>

            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-3xl font-bold text-gray-900">{PRICING.subscription[plan].display}</span>
              <span className="text-sm text-gray-500">/{plan === "monthly" ? "month" : "year"}</span>
              {plan === "yearly" && (
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded ml-1">
                  {PRICING.subscription.yearly.badge}
                </span>
              )}
            </div>

            <Button className="w-full mt-5" size="lg" loading={loadingSub} onClick={subscribe}>
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
