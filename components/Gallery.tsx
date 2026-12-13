"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Heart, X } from "lucide-react";
import { img } from "@/lib/util";

/** شبكة صور مع عارض كامل. مع favKey يقدر العميل يختار صوره المفضلة. */
export function Gallery({
  photos,
  fav,
  onFav,
}: {
  photos: string[];
  fav?: string[];
  onFav?: (key: string) => void;
}) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i + 1) % photos.length));
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, photos.length]);

  const key = (i: number) => `${photos[i]}-${i}`;

  return (
    <>
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
        {photos.map((p, i) => {
          const isFav = fav?.includes(key(i));
          return (
            <div key={key(i)} className="relative aspect-square overflow-hidden rounded-[10px] bg-surface-2">
              <button className="absolute inset-0 w-full h-full p-0 border-0" onClick={() => setOpen(i)} aria-label={`عرض الصورة ${i + 1}`}>
                <img src={img(p, true)} alt="" className="w-full h-full object-cover" loading="lazy" />
              </button>
              {onFav && (
                <button
                  onClick={() => onFav(key(i))}
                  aria-pressed={isFav}
                  aria-label={isFav ? "شيلها من المفضلة" : "أضفها للمفضلة"}
                  className="absolute top-1 start-1 w-11 h-11 grid place-items-center"
                >
                  <span className="w-8 h-8 grid place-items-center rounded-full bg-black/55">
                    <Heart size={16} fill={isFav ? "var(--accent)" : "none"} color={isFav ? "var(--accent)" : "#fff"} aria-hidden="true" />
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center fade-in" role="dialog" aria-modal="true" aria-label="عارض الصور">
          <img src={img(photos[open])} alt="" className="max-w-full max-h-[85dvh] object-contain" />
          <button className="absolute top-4 end-4 btn btn-ghost !px-0 w-11" onClick={() => setOpen(null)} aria-label="إغلاق">
            <X size={20} aria-hidden="true" />
          </button>
          <button
            className="absolute start-3 top-1/2 -translate-y-1/2 btn btn-ghost !px-0 w-11"
            onClick={() => setOpen((open - 1 + photos.length) % photos.length)}
            aria-label="السابقة"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
          <button
            className="absolute end-3 top-1/2 -translate-y-1/2 btn btn-ghost !px-0 w-11"
            onClick={() => setOpen((open + 1) % photos.length)}
            aria-label="التالية"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <div className="absolute bottom-5 inset-x-0 text-center label">
            <span className="num">
              {open + 1} / {photos.length}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
