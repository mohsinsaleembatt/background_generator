"use client";

import { useState } from "react";

function OutputBlock({ title, text }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-zinc-900">{title}</h2>
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-800 transition hover:bg-zinc-100"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 font-mono text-sm text-emerald-300">
        {text}
      </pre>
    </div>
  );
}

export default function CssOutputPanel({ cssText, tailwindText }) {
  return (
    <div className="flex w-full flex-col gap-6">
      <OutputBlock title="Generated CSS" text={cssText} />
      <OutputBlock title="Tailwind class" text={tailwindText} />
    </div>
  );
}
