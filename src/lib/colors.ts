export const palette = {
  background: "#0B0F1A",
  surface: "#0F1525",
  textPrimary: "#E6EAF2",
  textDim: "#9BA3B4",
  accent1: "#EC7A37",
  accent2: "#F59E0B",
  accent3: "#14B8A6",
  ring: "#2A3348",
} as const;

export type PaletteKey = keyof typeof palette;
