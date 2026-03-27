"use client";

import { useState } from "react";

interface CodeBlockProps {
  content: string;
  variant?: "default" | "error" | "success";
  label?: string;
}

export default function CodeBlock({ content, variant = "default", label }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const borderColor =
    variant === "error"
      ? "border-l-red-500/60"
      : variant === "success"
        ? "border-l-green-500/60"
        : "border-l-gray-600";

  const bgTint =
    variant === "error"
      ? "bg-red-950/20"
      : variant === "success"
        ? "bg-green-950/20"
        : "bg-[#0d0d0d]";

  async function handleCopy() {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="relative group">
      {label && (
        <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
          {label}
        </div>
      )}
      <div className={`relative rounded-lg border-l-4 ${borderColor} ${bgTint} border border-white/5`}>
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 px-2 py-1 text-xs rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-gray-200 transition-colors opacity-0 group-hover:opacity-100"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
        <pre className="p-4 overflow-x-auto text-sm font-mono text-gray-300 whitespace-pre-wrap break-words leading-relaxed">
          {content}
        </pre>
      </div>
    </div>
  );
}
