export interface AccentColorOption {
  name: string;
  value: string;
}

export interface GradientOption {
  name: string;
  from: string;
  to: string;
}

/** Curated swatches offered in the builder's accent-color picker. */
export const ACCENT_COLORS: AccentColorOption[] = [
  { name: "Indigo", value: "#4f46e5" },
  { name: "Blue", value: "#2563eb" },
  { name: "Teal", value: "#0d9488" },
  { name: "Emerald", value: "#059669" },
  { name: "Amber", value: "#d97706" },
  { name: "Rose", value: "#e11d48" },
  { name: "Purple", value: "#9333ea" },
  { name: "Slate", value: "#334155" },
];

/** Curated two-tone gradients offered alongside solid colors. */
export const GRADIENT_PRESETS: GradientOption[] = [
  { name: "Sunset", from: "#f59e0b", to: "#ec4899" },
  { name: "Ocean", from: "#0ea5e9", to: "#0d9488" },
  { name: "Berry", from: "#9333ea", to: "#e11d48" },
  { name: "Forest", from: "#059669", to: "#3b82f6" },
  { name: "Dusk", from: "#4f46e5", to: "#db2777" },
  { name: "Flame", from: "#dc2626", to: "#f59e0b" },
];

/**
 * CSS custom property styles applied to a template's root — `fallback` is that
 * template's own default hue. `gradient`, when set, drives `--accent-gradient`
 * with the user's two chosen colors instead of a derived single-hue gradient.
 */
export function accentVars(
  accentColor: string | undefined,
  fallback: string,
  gradient?: { from: string; to: string }
): React.CSSProperties {
  const accent = gradient ? gradient.from : accentColor || fallback;
  const dark = `color-mix(in srgb, ${accent} 80%, black)`;
  return {
    ["--accent" as string]: accent,
    ["--accent-soft" as string]: `color-mix(in srgb, ${accent} 12%, white)`,
    ["--accent-softer" as string]: `color-mix(in srgb, ${accent} 6%, white)`,
    ["--accent-border" as string]: `color-mix(in srgb, ${accent} 30%, white)`,
    ["--accent-dark" as string]: dark,
    // Second gradient stop for panel/hero backgrounds — the user's chosen "to"
    // color when a gradient preset is picked, otherwise the same derived dark
    // shade as --accent-dark (so unmodified templates render identically).
    ["--accent-to" as string]: gradient ? gradient.to : dark,
  } as React.CSSProperties;
}
