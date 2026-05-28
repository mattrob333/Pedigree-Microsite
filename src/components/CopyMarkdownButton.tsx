"use client";

import { useState } from "react";

export function CopyMarkdownButton({ path }: { path: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    const response = await fetch(path);
    const text = await response.text();
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <button
      onClick={copy}
      className="rounded-panel border border-line px-3 py-2 text-xs font-semibold text-slateText transition duration-300 hover:border-steel hover:text-ink active:scale-[0.98]"
    >
      {copied ? "Copied" : "Copy Markdown"}
    </button>
  );
}
