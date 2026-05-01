"use client";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { useResumeStore } from "@/lib/store";

interface Props {
  filename?: string;
}

export function PDFExport({ filename = "resume" }: Props) {
  const { id, template, data } = useResumeStore();

  const exportPDF = () => {
    const printId = id || "preview";
    const printData = { template, data, title: filename };
    sessionStorage.setItem(`print-${printId}`, JSON.stringify(printData));

    const printWindow = window.open(`/print/${printId}`, "_blank");
    if (!printWindow) {
      alert("Please allow popups to download the PDF.");
    }
  };

  return (
    <Button onClick={exportPDF} className="gap-2">
      <Download size={16} />
      Download PDF
    </Button>
  );
}
