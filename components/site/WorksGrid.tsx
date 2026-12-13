"use client";

import { useState } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { publicCoverages, type Coverage } from "@/lib/data";
import { hijri } from "@/lib/date";
import { img } from "@/lib/util";
import { YtThumb } from "@/components/YtThumb";

const FILTERS = [
  { k: "الكل", label: "الكل" },
  { k: "زواج", label: "زواجات" },
  { k: "ملكة", label: "ملكات" },
  { k: "مناسبة عائلية", label: "مناسبات عائلية" },
  { k: "تخرج", label: "تخرج" },
  { k: "تغطية رسمية", label: "تغطيات رسمية" },
  { k: "تصوير عقاري", label: "تصوير عقاري" },
] as const;


function Still({ c, big }: { c: Coverage; big?: boolean }) {
  return (
    <Link href={`/site/coverage/${c.slug}/`} className="group block">
      <div className={`relative overflow-hidden rounded-[6px] bg-surface-2 ${big ? "aspect-[16/10]" : "aspect-[3/2]"}`}>
        {c.youtube ? (
          <YtThumb id={c.youtube} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <img
            src={img(c.img, true)}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
        <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-white">
          <Play size={12} fill="currentColor" aria-hidden="true" /> {c.youtube ? "فيلم على يوتيوب" : c.video.split("—")[1]?.trim()}
        </span>
        {!c.real && <span className="absolute top-3 start-3 text-[12px] font-medium px-2 py-0.5 rounded-full bg-black/45 text-white/85">تجريبي</span>}
      </div>
      <div className={`mt-3 font-bold ${big ? "text-[20px]" : "text-[17px]"} group-hover:text-accent transition-colors`}>{c.title}</div>
      <div className="text-[14px] text-muted mt-0.5">
        {c.city}، {hijri(c.date)}
      </div>
    </Link>
  );
}

export function WorksGrid({ limit, featured = false, exclude }: { limit?: number; featured?: boolean; exclude?: string }) {
  const [f, setF] = useState<(typeof FILTERS)[number]["k"]>("الكل");
  const list = publicCoverages()
    .filter((c) => c.slug !== exclude)
    .filter((c) => f === "الكل" || c.type === f)
    .slice(0, limit ?? 99);
  const head = featured ? list.slice(0, 2) : [];
  const rest = featured ? list.slice(2) : list;

  return (
    <div>
      <div className="tabs scroll-x mb-8" role="tablist" aria-label="تصفية الأعمال">
        {FILTERS.map((x) => (
          <button key={x.k} role="tab" className="tab" data-on={f === x.k} aria-selected={f === x.k} onClick={() => setF(x.k)}>
            {x.label}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="text-muted py-10 text-center m-0">ما فيه أعمال منشورة من هالنوع للحين.</p>
      ) : (
        <div className="grid gap-x-6 gap-y-10">
          {head.length > 0 && (
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-10">
              {head.map((c) => (
                <Still key={c.slug} c={c} big />
              ))}
            </div>
          )}
          {rest.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {rest.map((c) => (
                <Still key={c.slug} c={c} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
