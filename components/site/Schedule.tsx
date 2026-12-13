"use client";

import { useState } from "react";
import { EVENTS } from "@/lib/data";
import { greg, hijriParts, hijriMonthName, today, weekday } from "@/lib/date";

export function Schedule() {
  const [tab, setTab] = useState<"next" | "past">("next");
  const t = today();
  const list = EVENTS.filter((e) => e.showInSchedule)
    .filter((e) => (tab === "next" ? e.date >= t : e.date < t))
    .sort((a, b) => (tab === "next" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)))
    .slice(0, 6);

  return (
    <div>
      <div className="flex gap-2 mb-4" role="tablist" aria-label="الجدول">
        <button role="tab" aria-selected={tab === "next"} className="chip" data-on={tab === "next"} onClick={() => setTab("next")}>
          القادمة
        </button>
        <button role="tab" aria-selected={tab === "past"} className="chip" data-on={tab === "past"} onClick={() => setTab("past")}>
          السابقة
        </button>
      </div>
      <ul className="m-0 p-0 list-none card divide-y divide-[var(--line)] overflow-hidden">
        {list.map((e) => {
          const h = hijriParts(e.date);
          const tonight = e.date === t;
          const done = e.date < t;
          return (
            <li key={e.id} className="flex items-center gap-4 p-4">
              <div className="w-[64px] flex-none text-center">
                <div className="num text-[26px] font-semibold leading-none">{h.d}</div>
                <div className="text-[13px] text-muted mt-1">{hijriMonthName(e.date)}</div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold">{e.publicTitle}</div>
                <div className="text-[14px] text-muted">
                  {weekday(e.date)} · {greg(e.date, false)}
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap">
                <span className="dot" style={{ background: tonight ? "var(--good)" : done ? "var(--faint)" : "var(--accent)" }} />
                {tonight ? "الليلة" : done ? "تمت" : "مجدولة"}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="label mt-3 mb-0">نعرض نوع المناسبة والمدينة فقط، والتفاصيل تبقى خاصة.</p>
    </div>
  );
}
