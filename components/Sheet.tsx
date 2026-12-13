"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

/** نافذة سفلية على الجوال، ووسط الشاشة على الكمبيوتر. تقفل بـ Esc أو الضغط خارجها. */
export function Sheet({
  open,
  onClose,
  title,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center fade-in" role="dialog" aria-modal="true" aria-label={title}>
      <button className="absolute inset-0 bg-black/60 cursor-default" aria-label="إغلاق" onClick={onClose} tabIndex={-1} />
      <div
        ref={ref}
        tabIndex={-1}
        className={`relative w-full ${wide ? "md:max-w-[720px]" : "md:max-w-[480px]"} max-h-[90dvh] overflow-y-auto bg-surface border hairline rounded-t-[20px] md:rounded-[20px] p-5 pb-[calc(20px+env(safe-area-inset-bottom))] outline-none`}
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="text-[18px] font-semibold m-0">{title}</h2>
          <button className="btn btn-ghost btn-sm !px-0 w-11" onClick={onClose} aria-label="إغلاق">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
