"use client";
import { useEffect, useRef, useState } from "react";
import { useSession, signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Download, Crown } from "lucide-react";
import { useResumeStore } from "@/lib/store";
import { AuthModal } from "@/components/billing/AuthModal";
import { PricingModal } from "@/components/billing/PricingModal";
import { Toast } from "@/components/ui/Toast";

const PENDING_DOWNLOAD_KEY = "resumeforge-pending-download";
const DRAFT_KEY = "resumeforge-draft";

interface Props {
  filename?: string;
}

export function PDFExport({ filename = "resume" }: Props) {
  const { status } = useSession();
  const { id, title, template, data, setId } = useResumeStore();
  const [loading, setLoading] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showPricing, setShowPricing] = useState(false);
  const [entitled, setEntitled] = useState(false);
  const [toast, setToast] = useState("");
  const [toastType, setToastType] = useState<"success" | "error">("success");
  const resumedRef = useRef(false);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToastType(type);
    setToast(message);
  };

  useEffect(() => {
    if (status !== "authenticated") {
      setEntitled(false);
      return;
    }
    const qs = id ? `?resumeId=${id}` : "";
    fetch(`/api/subscription/status${qs}`)
      .then((r) => r.json())
      .then((d) => setEntitled(!!d.entitled))
      .catch(() => setEntitled(false));
  }, [id, status]);

  useEffect(() => {
    if (status === "authenticated" && !resumedRef.current && sessionStorage.getItem(PENDING_DOWNLOAD_KEY)) {
      resumedRef.current = true;
      sessionStorage.removeItem(PENDING_DOWNLOAD_KEY);
      exportPDF();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const openPrintTab = (resumeId: string) => {
    const printWindow = window.open(`/print/${resumeId}`, "_blank");
    if (!printWindow) {
      showToast("Please allow popups to download the PDF.", "error");
    }
  };

  const ensureSaved = async (): Promise<string | null> => {
    if (id) return id;
    const res = await fetch("/api/resumes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title || filename, template, data }),
    });
    if (!res.ok) return null;
    const saved = await res.json();
    setId(saved.id);
    return saved.id;
  };

  const exportPDF = async () => {
    if (loading) return;
    setLoading(true);
    try {
      if (status !== "authenticated") {
        setShowAuth(true);
        return;
      }

      const resumeId = await ensureSaved();
      if (!resumeId) {
        showToast("Something went wrong saving your resume. Please try again.", "error");
        return;
      }

      const statusRes = await fetch(`/api/subscription/status?resumeId=${resumeId}`);
      const { entitled: isEntitled } = await statusRes.json();

      if (isEntitled) {
        openPrintTab(resumeId);
      } else {
        setShowPricing(true);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ title, template, data }));
    sessionStorage.setItem(PENDING_DOWNLOAD_KEY, "1");
    signIn("google", { callbackUrl: window.location.href });
  };

  return (
    <>
      <Button onClick={exportPDF} loading={loading} className="gap-2">
        <Download size={16} />
        Download PDF
        {!entitled && <Crown size={14} className="text-amber-400" />}
      </Button>

      <AuthModal
        open={showAuth}
        onClose={() => setShowAuth(false)}
        onAuthenticated={() => {
          setShowAuth(false);
          exportPDF();
        }}
        onGoogleSignIn={handleGoogleSignIn}
      />

      {id && (
        <PricingModal
          open={showPricing}
          onClose={() => setShowPricing(false)}
          resumeId={id}
          onEntitled={() => {
            setShowPricing(false);
            setEntitled(true);
            openPrintTab(id);
            showToast("Payment successful! Your download is starting.", "success");
          }}
        />
      )}

      {toast && <Toast message={toast} type={toastType} />}
    </>
  );
}
