"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { BASE } from "@/lib/util";

/** رمز QR حقيقي يفتح الرابط المعطى على نفس الموقع */
export function QR({ path, size = 180, label }: { path: string; size?: number; label: string }) {
  const [src, setSrc] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    const u = `${window.location.origin}${BASE}${path}`;
    setUrl(u);
    QRCode.toDataURL(u, { margin: 1, width: size * 2, color: { dark: "#111417", light: "#ffffff" } })
      .then(setSrc)
      .catch(() => setSrc(""));
  }, [path, size]);

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <div className="bg-white rounded-[14px] p-2.5" style={{ width: size + 20, height: size + 20 }}>
        {src ? <img src={src} width={size} height={size} alt={label} /> : <div style={{ width: size, height: size }} />}
      </div>
      {src && (
        <a href={src} download="qr.png" className="text-[14px] text-accent">
          تنزيل الرمز
        </a>
      )}
      <span className="sr-only">{url}</span>
    </div>
  );
}
