"use client";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";
import { useState } from "react";

interface Props {
  previewId?: string;
  filename?: string;
}

export function PDFExport({ previewId = "resume-preview", filename = "resume" }: Props) {
  const [loading, setLoading] = useState(false);

  const exportPDF = async () => {
    setLoading(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const jsPDF = (await import("jspdf")).default;

      const element = document.getElementById(previewId);
      if (!element) return;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        logging: false,
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.95);
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: "letter",
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const x = (pdfWidth - imgWidth * ratio) / 2;
      const y = 0;

      if (imgHeight * ratio > pdfHeight) {
        let position = 0;
        const pageHeight = imgWidth * ratio * (pdfHeight / pdfWidth);
        while (position < imgHeight) {
          pdf.addImage(imgData, "JPEG", x, -position * ratio, imgWidth * ratio, imgHeight * ratio);
          position += pageHeight;
          if (position < imgHeight) pdf.addPage();
        }
      } else {
        pdf.addImage(imgData, "JPEG", x, y, imgWidth * ratio, imgHeight * ratio);
      }

      pdf.save(`${filename}.pdf`);
    } catch (err) {
      console.error("PDF export failed:", err);
      alert("PDF export failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button onClick={exportPDF} loading={loading} className="gap-2">
      <Download size={16} />
      Download PDF
    </Button>
  );
}
