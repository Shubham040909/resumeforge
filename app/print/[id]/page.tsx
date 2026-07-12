"use client";
import { use, useEffect, useState } from "react";
import { TemplateRenderer } from "@/components/builder/ResumePreview";
import { ResumeTemplate, ResumeData } from "@/types/resume";
import { PricingModal } from "@/components/billing/PricingModal";

interface PrintData {
  template: ResumeTemplate;
  data: ResumeData;
  title: string;
}

export default function PrintPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [printData, setPrintData] = useState<PrintData | null>(null);
  const [needsPayment, setNeedsPayment] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const loadPrintData = async () => {
    const res = await fetch(`/api/resumes/${id}/print-data`);
    if (res.status === 402) {
      setNeedsPayment(true);
      return;
    }
    if (!res.ok) {
      setNotFound(true);
      return;
    }
    setNeedsPayment(false);
    setPrintData(await res.json());
  };

  useEffect(() => {
    loadPrintData();
  }, [id]);

  useEffect(() => {
    if (printData) {
      const timer = setTimeout(() => window.print(), 500);
      return () => clearTimeout(timer);
    }
  }, [printData]);

  if (notFound) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        Resume not found.
      </div>
    );
  }

  if (needsPayment) {
    return (
      <PricingModal
        open
        onClose={() => window.close()}
        resumeId={id}
        onEntitled={loadPrintData}
      />
    );
  }

  if (!printData) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        Loading resume...
      </div>
    );
  }

  return (
    <>
      <style>{`
        @media print {
          @page { size: letter; margin: 0; }
          html, body { margin: 0; padding: 0; }
          .no-print { display: none !important; }
        }
        body { margin: 0; padding: 0; background: white; }
      `}</style>

      <div className="no-print bg-gray-100 p-4 flex gap-3 items-center">
        <button
          onClick={() => window.print()}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700"
        >
          Save as PDF / Print
        </button>
        <button
          onClick={() => window.close()}
          className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300"
        >
          Close
        </button>
        <span className="text-xs text-gray-500">
          In the print dialog, select "Save as PDF" and set margins to "None"
        </span>
      </div>

      <div style={{ width: "816px", margin: "0 auto", background: "white" }}>
        <TemplateRenderer template={printData.template} data={printData.data} />
      </div>
    </>
  );
}
