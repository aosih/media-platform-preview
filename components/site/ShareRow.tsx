"use client";

import { useEffect, useState } from "react";
import { BASE, waLink } from "@/lib/util";
import { CopyButton } from "@/components/CopyButton";

export function ShareRow({ path, title }: { path: string; title: string }) {
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(`${window.location.origin}${BASE}${path}`), [path]);
  return (
    <div className="flex flex-wrap gap-2">
      <a
        href={waLink(`${title}\n${url}`, "")}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-sm"
        style={{ background: "#25D366", color: "#062b16" }}
      >
        أرسل بالواتساب
      </a>
      <a
        href={`https://x.com/intent/post?text=${encodeURIComponent(`${title} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-ghost btn-sm"
      >
        شارك في إكس
      </a>
      <CopyButton text={url} label="انسخ الرابط" />
    </div>
  );
}
