import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { SectionKey, DEFAULT_SECTION_ORDER } from "@/types/resume";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Falls back to the standard order for resumes saved before section reordering existed. */
export function resolveSectionOrder(order?: SectionKey[]): SectionKey[] {
  if (!order || order.length === 0) return DEFAULT_SECTION_ORDER;
  // Guard against a stored order that's missing a key (e.g. partial data) —
  // append any missing keys at the end so a section never silently disappears.
  const missing = DEFAULT_SECTION_ORDER.filter((k) => !order.includes(k));
  return [...order, ...missing];
}

/** Initials fallback for templates that show a photo — used when no photo is set. */
export function getInitials(fullName: string): string {
  return (fullName || "Your Name")
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const [year, month] = dateStr.split("-");
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}
