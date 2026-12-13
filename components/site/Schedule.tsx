"use client";

import { useState } from "react";
import { EVENTS } from "@/lib/data";
import { greg, hijriMonthName, hijriParts, today, weekday } from "@/lib/date";

export function Schedule() {
  const [tab, setTab] = useState<"next" | "past">("next");
  const t = today();
  const list = EVENTS.filter((e) => e.showInSchedule)
    .filter((e) => (tab === "next" ? e.date >= t : e.date < t))
    .sort((a, b) => (tab === "next" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)))
    .slice(0, 6);

  return (
    <div>
      <div className="tabs mb-2" role="tablist" aria-label="الجدول">
        <button role="tab" className="tab" aria-selected={tab === "next"} data-on={tab === "next"} onClick={() => setTab("next")}>
          القادمة
        </button>
        <button role="tab" className="tab" aria-selected={tab === "past"} data-on={tab === "past"} onClick={() => setTab("past")}>
          السابقة
        </button>
      </div>
      <ol className="m-0 p-0 list-none grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
        {list.map((e) => {
          const h = hijriParts(e.date);
          const tonight = e.date === t;
          const done = e.date < t;
          return (
            <li key={e.id} className="flex items-center gap-5 py-5 border-b hairline">
              <div className="w-[68px] flex-none text-center">
                <div className="num text-[44px] font-light leading-none text-accent">{h.d}</div>
                <div className="text-[14px] text-muted mt-1.5">{hijriMonthName(e.date)}</div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-[17px]">{e.type}</div>
                <div className="text-[15px] text-muted">
                  {e.city === "—" ? e.venue : e.city}، {weekday(e.date)} {greg(e.date, false)}
                </div>
              </div>
              {(tonight || done) && (
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap">
                  <span className="dot" style={{ background: tonight ? "var(--good)" : "var(--faint)" }} />
                  {tonight ? "الليلة" : "تمت"}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
