export interface FontOption {
  name: string;
  /** CSS font-family value */
  value: string;
}

/** Curated fonts offered in the builder's font picker — a mix of web-safe system
 * fonts and Google Fonts already loaded via next/font in app/layout.tsx. */
export const FONT_OPTIONS: FontOption[] = [
  { name: "Inter", value: "var(--font-inter), sans-serif" },
  { name: "Roboto", value: "var(--font-roboto), sans-serif" },
  { name: "Arial", value: "Arial, Helvetica, sans-serif" },
  { name: "Georgia", value: "Georgia, serif" },
  { name: "Times New Roman", value: "'Times New Roman', Times, serif" },
  { name: "Merriweather", value: "var(--font-merriweather), serif" },
  { name: "Lora", value: "var(--font-lora), serif" },
  { name: "Lato", value: "var(--font-lato), sans-serif" },
  { name: "Karla", value: "var(--font-karla), sans-serif" },
  { name: "Work Sans", value: "var(--font-work-sans), sans-serif" },
  { name: "Poppins", value: "var(--font-poppins), sans-serif" },
];

/** Resolves a template element's font — the user's chosen font if set, otherwise
 * that element's own original default (keeps unmodified resumes pixel-identical). */
export function resolveFontFamily(fontFamily: string | undefined, fallback: string): string {
  return fontFamily || fallback;
}
