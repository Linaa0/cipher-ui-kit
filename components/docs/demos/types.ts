import type { ComponentType } from "react";

export interface Demo {
  /** The main live example. Also used on the /components index. */
  preview: ComponentType;
  /** Every variant and state, laid out for review. */
  states?: ComponentType;
}
