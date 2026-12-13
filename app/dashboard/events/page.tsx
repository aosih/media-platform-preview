"use client";

import { useState } from "react";
import Link from "next/link";
import { EVENTS, remaining, teamName } from "@/lib/data";
import { greg, hijri, today } from "@/lib/date";
import { Page, PageHead } from "@/components/dash/DashShell";
import { SAR, StatusPill, stageInfo } from "@/components/ui";

const FILTERS = [
  { k: "next", label: "القادمة", f: (s: number, d: string) => d >= today() && s <= 2 },
  { k: "deliver", label: "بانتظار التسليم", f: (s: number) => s === 3 },
  { k: "done", label: "المكتملة", f: (s: number) => s === 4 },
  { k: "all", label: "الكل", f: () => true },
] as const;

export default function Events() {
  const [k, setK] = useState<(typeof FILTERS)[number]["k"]>("next");
  const F = FILTERS.find((x) => x.k === k)!;
  const list = EVENTS.filter((e) => F.f(e.stage, e.date)).sort((a, b) => (k === "next" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));

  return (
    <Page>
      <PageHead title="المناسبات" sub="كل مناسبة مربوطة بتاريخها وفريقها وفلوسها وملفاتها." />
      <div className="flex gap-2 scroll-x mb-4" role="tablist">
        {FILTERS.map((x) => (
          <button key={x.k} role="tab" aria-selected={k === x.k} className="chip" data-on={k === x.k} onClick={() => setK(x.k)}>
            {x.label} <span className="num">{EVENTS.filter((e) => x.f(e.stage, e.date)).length}</span>
          </button>
        ))}
      </div>

      {/* كمبيوتر: جدول */}
      <div className="hidden md:block card overflow-hidden">
        <table className="w-full border-separate border-spacing-0 text-[15px]">
          <thead>
            <tr className="text-start">
              {["المناسبة", "التاريخ", "المدينة", "الفريق", "المتبقي", "الحالة"].map((h) => (
                <th key={h} scope="col" className="label text-start font-medium px-4 py-3 border-b hairline">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((e) => (
              <tr key={e.id} className="hover:bg-white/[.03]">
                <th scope="row" className="text-start font-semibold px-4 py-3 border-b hairline">
                  <Link href={`/dashboard/events/${e.id}/`} className="hover:text-accent">
                    {e.title}
                  </Link>
                </th>
                <td className="px-4 py-3 border-b hairline">
                  {hijri(e.date)}
                  <div className="text-[13px] text-muted">{greg(e.date)}</div>
                </td>
                <td className="px-4 py-3 border-b hairline">{e.city}</td>
                <td className="px-4 py-3 border-b hairline text-muted">{e.team.map(teamName).join("، ")}</td>
                <td className="px-4 py-3 border-b hairline">{remaining(e) ? <SAR n={remaining(e)} /> : <span className="text-muted">—</span>}</td>
                <td className="px-4 py-3 border-b hairline">
                  <StatusPill {...stageInfo(e.stage, e.date, today())} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* جوال: بطاقات */}
      <ul className="md:hidden m-0 p-0 list-none space-y-2">
        {list.map((e) => (
          <li key={e.id}>
            <Link href={`/dashboard/events/${e.id}/`} className="card p-4 flex flex-col gap-2">
              <div className="flex items-start justify-between gap-3">
                <span className="font-semibold">{e.title}</span>
                <StatusPill {...stageInfo(e.stage, e.date, today())} />
              </div>
              <span className="text-[14px] text-muted">
                {hijri(e.date)} · {e.city}
              </span>
              {remaining(e) > 0 && (
                <span className="text-[14px]">
                  متبقي <SAR n={remaining(e)} />
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}
