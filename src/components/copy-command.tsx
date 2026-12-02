"use client";

import { useState } from "react";

/** A shell command with a copy button. */
export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable (e.g. insecure context): the command stays selectable.
    }
  };

  return (
    <div className="flex h-[52px] items-center gap-3 rounded-full border border-line bg-white pl-5 pr-1.5 font-mono text-[14px]">
      <span className="select-all whitespace-nowrap">
        <span className="text-dim">$ </span>
        {command}
      </span>
      <button
        type="button"
        onClick={copy}
        className="ml-auto rounded-full bg-apron px-3.5 py-2 text-[12px] font-medium text-ink transition-colors hover:bg-line"
        aria-label={`Copy command: ${command}`}
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
