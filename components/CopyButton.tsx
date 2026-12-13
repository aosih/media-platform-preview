"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({ text, label = "نسخ", className = "" }: { text: string; label?: string; className?: string }) {
  const [ok, setOk] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* بعض المتصفحات تمنع النسخ */
    }
    setOk(true);
    setTimeout(() => setOk(false), 1600);
  };
  return (
    <button type="button" onClick={copy} className={`btn btn-ghost btn-sm ${className}`}>
      {ok ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      {ok ? "انتسخ" : label}
    </button>
  );
}
