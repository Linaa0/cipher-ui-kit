// The Cipher Seal: nested Imigongo diamonds. One mark, three optical masters.
// Every master is drawn on its own grid so strokes and gaps stay legible at that size.

export type SealOptical = "micro" | "small" | "full";

export interface SealMaster {
  /** viewBox edge length */
  box: number;
  /** half diagonals of the rings, outermost first */
  rings: number[];
  /** stroke width of the rings, in viewBox units */
  stroke: number;
  /** half diagonal of the solid core */
  core: number;
  /** stroke width used when the core is drawn as an outline */
  coreStroke: number;
  /** dash pattern for the pending outer ring */
  dash: string;
  /** dot pattern for the expired outer ring */
  dot: string;
}

export const SEAL_MASTERS: Record<SealOptical, SealMaster> = {
  // 16px and below: outer ring and core only. 2px clear gap at 16px.
  micro: { box: 16, rings: [6.9], stroke: 1.5, core: 3, coreStroke: 1, dash: "2.4 1.6", dot: "0.01 2.6" },
  // 17 to 32px: three rings at 1.5px strokes, gaps of 1.5px or more at 24px.
  small: { box: 24, rings: [10.75, 6.5], stroke: 1.5, core: 3, coreStroke: 1, dash: "3.2 2.2", dot: "0.01 3" },
  // 33px and up: the master drawing.
  full: { box: 48, rings: [21.5, 13], stroke: 3, core: 6.5, coreStroke: 1.75, dash: "6 4.5", dot: "0.01 6" },
};

export const opticalFor = (px: number): SealOptical => (px <= 20 ? "micro" : px <= 32 ? "small" : "full");

export const diamond = (c: number, r: number) => `M${c} ${c - r}L${c + r} ${c}L${c} ${c + r}L${c - r} ${c}Z`;
export const leftHalf = (c: number, r: number) => `M${c} ${c - r}L${c} ${c + r}L${c - r} ${c}Z`;

export const SEAL_STATES = ["verified", "pending", "unverified", "revoked", "expired", "disputed"] as const;
export type SealState = (typeof SEAL_STATES)[number];

export const SEAL_LABELS: Record<SealState, string> = {
  verified: "Verified",
  pending: "Pending",
  unverified: "Unverified",
  revoked: "Revoked",
  expired: "Expired",
  disputed: "Disputed",
};

/** Semantic color variable per state. Only Verified uses the accent. */
export const SEAL_COLORS: Record<SealState, string> = {
  verified: "var(--cx-color-accent-fg)",
  pending: "var(--cx-color-info)",
  unverified: "var(--cx-color-fg-tertiary)",
  revoked: "var(--cx-color-danger)",
  expired: "var(--cx-color-fg-tertiary)",
  disputed: "var(--cx-color-warning)",
};

export const SEAL_SIZES = { sm: 16, md: 24, lg: 48, xl: 96 } as const;
export type SealSize = keyof typeof SEAL_SIZES;
