"use client";
import { CheckCircle2, AlertCircle } from "lucide-react";

interface Props {
  message: string;
  type?: "success" | "error";
}

export function Toast({ message, type = "success" }: Props) {
  const isError = type === "error";
  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] text-sm font-medium px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 ${
        isError ? "bg-red-600 text-white" : "bg-gray-900 text-white"
      }`}
    >
      {isError ? (
        <AlertCircle size={16} className="text-red-100" />
      ) : (
        <CheckCircle2 size={16} className="text-emerald-400" />
      )}
      {message}
    </div>
  );
}
