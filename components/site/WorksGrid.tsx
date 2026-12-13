"use client";

import { useState } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { publicCoverages } from "@/lib/data";
import { hijri } from "@/lib/date";
import { img } from "@/lib/util";

const FILTERS = ["الكل", "زواج", "ملكة", "مناسبة عائلية", "تخرج", "تغطية رسمية", "تصوير عقاري"] as const;

export function WorksGrid({ limit }: { limit?: number }) {
  const [f, setF] = useState<(typeof FILTERS)[number]>("الكل");
  const all = publicCoverages();
  const list = all.filter((c) => f === "الكل" || c.type === f).slice(0, limit ?? 99);

  return (
    <div>
      <div className="flex gap-2 mb-4 scroll-x -mx-4 px-4" role="group" aria-label="تصفية الأعمال">
        {FILTERS.map((x) => (
          <button key={x} className="chip" data-on={f === x} aria-pressed={f === x} onClick={() => setF(x)}>
            {x}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="text-muted card p-6 text-center m-0">ما فيه تغطيات منشورة من هالنوع للحين.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {list.map((c) => (
            <Link key={c.slug} href={`/site/coverage/${c.slug}/`} className="card overflow-hidden lift group">
              <div className="relative aspect-[16/10]">
                <img src={c.youtube ? `https://i.ytimg.com/vi/${c.youtube}/hqdefault.jpg` : img(c.img, true)} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 text-[13px] font-medium bg-black/50 rounded-full px-2.5 py-1">
                  <Play size={12} fill="currentColor" aria-hidden="true" /> {c.youtube ? "يوتيوب" : c.video.split("—")[1]?.trim()}
                </span>
                {!c.real && <span className="absolute top-3 start-3 tag !bg-black/55 !text-white">تجريبي</span>}
              </div>
              <div className="p-4">
                <div className="font-semibold">{c.title}</div>
                <div className="text-[14px] text-muted">
                  {c.city} · {hijri(c.date)}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
