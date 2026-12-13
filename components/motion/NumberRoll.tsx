"use client";

import type { CSSProperties } from "react";

export interface NumberRollProps {
  /** Already formatted for the locale, e.g. "48,213" or "RWF 18,500,000". Digits roll, everything else stays put. */
  value: string;
  className?: string;
}

const DIGITS = "0123456789";

/**
 * Tabular digits that roll to their new value. Each digit is a column of 0 to 9 moved with a
 * transform, so nothing reflows and nothing shifts sideways. Screen readers get the plain value.
 * Columns are keyed from the right, so units stay units when the number grows a digit.
 */
export function NumberRoll({ value, className }: NumberRollProps) {
  const chars = [...value];
  return (
    <span className={["cx-roll tabular", className].filter(Boolean).join(" ")}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="cx-roll-track">
        {chars.map((ch, i) => {
          const key = chars.length - i;
          const d = DIGITS.indexOf(ch);
          if (d < 0) {
            return (
              <span key={`s${key}`} className="cx-roll-static">
                {ch}
              </span>
            );
          }
          return (
            <span key={`d${key}`} className="cx-roll-digit">
              <span className="cx-roll-col" style={{ "--cx-roll": d } as CSSProperties}>
                {DIGITS.split("").map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
