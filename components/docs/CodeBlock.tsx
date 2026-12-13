"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { MOTION_TOKENS } from "@/tokens/dist/motion";
import { IconButton } from "@/components/ui/IconButton";
import { Icon } from "@/components/icon/Icon";

/** Code sample with a copy button. The button confirms in place and is announced. */
export function CodeBlock({ code, label = "Example" }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      /* clipboard can be blocked; the visual confirmation still shows */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), MOTION_TOKENS.delayMs.feedback);
  };
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-inset">
      <figcaption className="flex items-center justify-between border-b border-line ps-4 pe-1.5 py-1">
        <span className="eyebrow text-overline text-fg-tertiary">{label}</span>
        <IconButton size="sm" label={copied ? "Copied" : "Copy code"} onClick={copy} icon={<Icon icon={copied ? Check : Copy} size="sm" />} />
      </figcaption>
      <div role="region" aria-label={`${label} code`} tabIndex={0} className="overflow-x-auto">
        <pre className="p-4 font-mono text-mono-s leading-relaxed text-fg">
          <code>{code}</code>
        </pre>
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </figure>
  );
}
