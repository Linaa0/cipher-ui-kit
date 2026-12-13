import resolved from "@/tokens/dist/resolved.json";
import names from "@/tokens/dist/names.json";

type Entry = { value: unknown; type: string | null; description: string | null; ref: string | null };
export const TOKENS = resolved as Record<string, Entry>;
export const COLOR_NAMES = names as Record<string, string>;

export const tokensUnder = (prefix: string) =>
  Object.entries(TOKENS).filter(([k]) => k.startsWith(prefix + "."));

export const colorOf = (path: string) => TOKENS[path]?.value as string;

/** Semantic color hex for a theme, by its public name (e.g. "fg-secondary"). */
export const themeColor = (theme: "dark" | "light", publicName: string) => {
  const key = Object.entries(COLOR_NAMES).find(([, v]) => v === publicName)?.[0];
  if (!key) throw new Error(`Unknown color ${publicName}`);
  return colorOf(`color.${theme}.${key}`);
};

export const px = (v: unknown) => {
  if (v && typeof v === "object" && "value" in v) {
    const d = v as { value: number; unit: string };
    return `${d.value}${d.unit}`;
  }
  return String(v);
};
