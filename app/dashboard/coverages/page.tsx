"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarClock, Eye, Plus } from "lucide-react";
import { COVERAGES, EVENTS, type Visibility } from "@/lib/data";
import { hijri } from "@/lib/date";
import { useLocal } from "@/lib/store";
import { img } from "@/lib/util";
import { Page, PageHead } from "@/components/dash/DashShell";
import { Sheet } from "@/components/Sheet";
import { Num } from "@/components/ui";

const VIS: Visibility[] = ["عام", "للعميل فقط", "مخفي"];

export default function Coverages() {
  const [vis, setVis] = useLocal<Record<string, Visibility>>("cov-vis", {});
  const [adding, setAdding] = useState(false);

  return (
    <Page>
      <PageHead
        title="التغطيات"
        sub="كل تغطية لها صفحة ورابط. تتحكم مين يشوفها ومتى تنزل."
        action={
          <button className="btn btn-white" onClick={() => setAdding(true)}>
            <Plus size={18} aria-hidden="true" /> أضف تغطية
          </button>
        }
      />
      <ul className="m-0 p-0 list-none grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {COVERAGES.map((c) => {
          const v = vis[c.slug] ?? c.visibility;
          return (
            <li key={c.slug} className="card overflow-hidden flex flex-col">
              <div className="relative aspect-[16/9]">
                <img src={img(c.img, true)} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                {c.publishAt && v !== "عام" && (
                  <span className="absolute top-3 start-3 tag !bg-black/65 !text-white inline-flex items-center gap-1">
                    <CalendarClock size={14} aria-hidden="true" /> تنزل {hijri(c.publishAt, false)}
                  </span>
                )}
              </div>
              <div className="p-4 flex flex-col gap-3 flex-1">
                <div>
                  <div className="font-semibold">{c.title}</div>
                  <div className="text-[14px] text-muted flex items-center gap-3">
                    <span>
                      {c.city} · {hijri(c.date)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Eye size={14} aria-hidden="true" /> <Num>{c.views.toLocaleString("en-US")}</Num>
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-[12px] bg-white/[.05]" role="radiogroup" aria-label={`ظهور ${c.title}`}>
                  {VIS.map((x) => (
                    <button
                      key={x}
                      role="radio"
                      aria-checked={v === x}
                      onClick={() => setVis((p) => ({ ...p, [c.slug]: x }))}
                      className={`min-h-10 rounded-[9px] text-[13px] font-medium ${v === x ? "bg-text text-[#111417]" : "text-muted"}`}
                    >
                      {x}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2 mt-auto">
                  <Link href={`/site/coverage/${c.slug}/`} className="btn btn-ghost btn-sm flex-1">
                    صفحة التغطية
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="label mt-4">التغيير هنا للمعاينة فقط، وصفحات الموقع تعرض الإعداد الأصلي.</p>

      <Sheet open={adding} onClose={() => setAdding(false)} title="أضف تغطية">
        <form className="grid gap-4" onSubmit={(e) => (e.preventDefault(), setAdding(false))}>
          <label className="grid gap-2">
            <span className="label">المناسبة</span>
            <select className="input">
              {EVENTS.filter((e) => e.stage >= 3).map((e) => (
                <option key={e.id}>{e.title}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2">
            <span className="label">مجلد قوقل درايف (الصور والفيديو الأصلي)</span>
            <input className="input num text-start" dir="ltr" placeholder="https://drive.google.com/drive/folders/…" />
          </label>
          <label className="grid gap-2">
            <span className="label">فيديو يوتيوب (اختياري)</span>
            <input className="input num text-start" dir="ltr" placeholder="https://youtu.be/…" />
          </label>
          <label className="grid gap-2">
            <span className="label">موعد النشر للعموم (اختياري)</span>
            <input className="input" type="date" />
          </label>
          <p className="label m-0">نسحب الصور من المجلد ونرتبها تلقائيًا. الملفات تبقى بحسابك.</p>
          <button className="btn btn-accent" type="submit">
            أضف
          </button>
        </form>
      </Sheet>
    </Page>
  );
}
