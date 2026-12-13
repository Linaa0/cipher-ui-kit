"use client";

import { Seal } from "@/components/seal/Seal";
import { Spotlight } from "@/components/motion/Spotlight";

function Explains({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-caption text-fg-secondary">{children}</p>;
}

export function SpotlightDemo() {
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2">
        <Spotlight className="cx-surface-raised rounded-lg p-5 transition-transform duration-fast ease-standard hover:-translate-y-px">
          <div className="flex items-center gap-3">
            <Seal state="pending" size="md" />
            <div>
              <p className="eyebrow text-overline text-fg-tertiary">Cipher Permit record</p>
              <p className="text-label">Pending. Building permit for plot 2981.</p>
            </div>
          </div>
          <p className="mt-4 text-caption text-fg-secondary">Neutral light: interactive, not yet proven.</p>
        </Spotlight>
        <Spotlight verified className="cx-surface-raised rounded-lg p-5 transition-transform duration-fast ease-standard hover:-translate-y-px">
          <div className="flex items-center gap-3">
            <Seal state="verified" size="md" />
            <div>
              <p className="eyebrow text-overline text-fg-tertiary">Cipher Land record</p>
              <p className="text-label">Verified. Owned by Jean Mukamana since March 2019.</p>
            </div>
          </div>
          <p className="mt-4 text-caption text-fg-secondary">Malachite light: only on verified content.</p>
        </Spotlight>
      </div>
      <Explains>Move a mouse over the cards. The border catches light where the pointer is, which says "this is interactive" without adding a shadow. Position lives in CSS variables written once per frame, never in React state. Touch screens get nothing, because there is nothing to hover.</Explains>
    </div>
  );
}

