import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { TW_NAMES } from "@/tokens/dist/tailwind-names";

// tailwind-merge has to know Cipher's scales, or it would treat `text-label` (a size) and
// `text-fg` (a color) as the same group and drop one of them.
const twMerge = extendTailwindMerge({
  override: {
    theme: {
      color: [...TW_NAMES.color],
      text: [...TW_NAMES.text],
      radius: [...TW_NAMES.radius],
      shadow: [...TW_NAMES.shadow],
      ease: [...TW_NAMES.ease],
    },
  },
});

/** Join class names and let the caller's classes win over the component's defaults. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
