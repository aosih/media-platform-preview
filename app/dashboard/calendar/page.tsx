"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EVENTS } from "@/lib/data";
import { addDays, greg, gregMonthName, hijri, hijriMonthName, hijriParts, toDate, today, weekday } from "@/lib/date";
import { Page, PageHead } from "@/components/dash/DashShell";
import { StatusPill, stageInfo } from "@/components/ui";

const DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const RAMADAN = "2027-02-08";

function monthDays(anchor: string, mode: "h" | "g") {
  if (mode === "g") {
    const d = toDate(anchor);
    const first = new Date(d.getFullYear(), d.getMonth(), 1, 12);
    const out: string[] = [];
    for (let x = new Date(first); x.getMonth() === first.getMonth(); x.setDate(x.getDate() + 1)) {
      out.push(`${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`);
    }
    return out;
  }
  const h = hijriParts(anchor);
  let start = addDays(anchor, -(h.d - 1));
  while (hijriParts(start).d !== 1) start = addDays(start, hijriParts(start).d > 15 ? 1 : -1);
  const out: string[] = [];
  const m = hijriParts(start).m;
  for (let x = start; hijriParts(x).m === m; x = addDays(x, 1)) out.push(x);
  return out;
}

export default function CalendarPage() {
  const [mode, setMode] = useState<"h" | "g">("h");
  const [anchor, setAnchor] = useState(today());
  const [sel, setSel] = useState(today());

  const days = useMemo(() => monthDays(anchor, mode), [anchor, mode]);
  const lead = toDate(days[0]).getDay();
  const title = mode === "h" ? `${hijriMonthName(days[0])} ${hijriParts(days[0]).y}` : gregMonthName(days[0]);
  const sub = mode === "h" ? `${greg(days[0], false)} – ${greg(days[days.length - 1])}` : `${hijri(days[0], false)} – ${hijri(days[days.length - 1])}`;
  const move = (dir: 1 | -1) => setAnchor(dir === 1 ? addDays(days[days.length - 1], 2) : addDays(days[0], -2));

  const thursdays = useMemo(() => {
    const out: string[] = [];
    for (let x = today(); x < RAMADAN; x = addDays(x, 1)) if (toDate(x).getDay() === 4) out.push(x);
    return out;
  }, []);
  const bookedThu = thursdays.filter((d) => EVENTS.some((e) => e.date === d && e.stage >= 1));
  const selEvents = EVENTS.filter((e) => e.date === sel);

  return (
    <Page>
      <PageHead
        title="التقويم"
        sub="هجري وميلادي مع بعض، والحجوزات كلها في مكان واحد."
        action={
          <div className="flex gap-2" role="group" aria-label="نوع التقويم">
            <button className="chip" data-on={mode === "h"} aria-pressed={mode === "h"} onClick={() => setMode("h")}>
              هجري
            </button>
            <button className="chip" data-on={mode === "g"} aria-pressed={mode === "g"} onClick={() => setMode("g")}>
              ميلادي
            </button>
          </div>
        }
      />

      <p className="card-2 p-3 text-[15px] m-0 mb-5">
        باقي <span className="num font-semibold">{thursdays.length}</span> ليالي خميس قبل رمضان، محجوز منها{" "}
        <span className="num font-semibold">{bookedThu.length}</span>. الطلب يزيد في هالفترة.
      </p>

      <div className="grid lg:grid-cols-[1fr_320px] gap-5 items-start">
        <section className="card p-3 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <button className="btn btn-ghost btn-sm !px-0 w-11" onClick={() => move(-1)} aria-label="الشهر السابق">
              <ChevronRight size={18} aria-hidden="true" />
            </button>
            <div className="text-center">
              <h2 className="text-[19px] font-semibold m-0">{title}</h2>
              <div className="label">{sub}</div>
            </div>
            <button className="btn btn-ghost btn-sm !px-0 w-11" onClick={() => move(1)} aria-label="الشهر التالي">
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center mb-1">
            {DAYS.map((d) => (
              <div key={d} className="label py-1">
                <span className="hidden sm:inline">{d}</span>
                <span className="sm:hidden">{d.replace("ال", "").slice(0, 2)}</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: lead }, (_, i) => (
              <div key={`b${i}`} />
            ))}
            {days.map((d) => {
              const evs = EVENTS.filter((e) => e.date === d);
              const h = hijriParts(d).d;
              const g = toDate(d).getDate();
              const isToday = d === today();
              const isSel = d === sel;
              return (
                <button
                  key={d}
                  onClick={() => setSel(d)}
                  aria-pressed={isSel}
                  aria-label={`${weekday(d)} ${hijri(d)}${evs.length ? `، ${evs.length} مناسبة` : ""}`}
                  className={`min-h-[64px] sm:min-h-[92px] rounded-[10px] p-1.5 sm:p-2 text-start flex flex-col gap-1 border ${
                    isSel ? "border-[var(--accent)] bg-white/[.05]" : "border-transparent hover:bg-white/[.04]"
                  }`}
                >
                  <span className="flex items-baseline justify-between gap-1">
                    <span className={`num text-[16px] sm:text-[18px] font-semibold ${isToday ? "text-accent" : ""}`}>{mode === "h" ? h : g}</span>
                    <span className="num text-[13px] text-faint">{mode === "h" ? g : h}</span>
                  </span>
                  {evs.slice(0, 2).map((e) => (
                    <span key={e.id} className="hidden sm:block text-[13px] leading-tight rounded-[6px] px-1.5 py-1 bg-white/[.06]">
                      <span className="dot me-1 !w-1.5 !h-1.5 align-middle" style={{ background: stageInfo(e.stage, e.date, today()).color }} />
                      {e.type} · {e.city}
                    </span>
                  ))}
                  {evs.length > 0 && (
                    <span className="sm:hidden flex gap-1">
                      {evs.map((e) => (
                        <span key={e.id} className="dot" style={{ background: stageInfo(e.stage, e.date, today()).color }} />
                      ))}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        <aside className="card p-5">
          <h2 className="text-[17px] font-semibold m-0">{weekday(sel)}</h2>
          <p className="text-muted m-0 mb-4">
            {hijri(sel)} · {greg(sel)}
          </p>
          {selEvents.length === 0 ? (
            <p className="text-muted m-0">اليوم فاضي.</p>
          ) : (
            <ul className="m-0 p-0 list-none space-y-2">
              {selEvents.map((e) => (
                <li key={e.id}>
                  <Link href={`/dashboard/events/${e.id}/`} className="card-2 p-3 block hover:bg-white/[.06]">
                    <div className="font-semibold">{e.title}</div>
                    <div className="text-[14px] text-muted mb-2">
                      {e.time} · {e.venue}، {e.city}
                    </div>
                    <StatusPill {...stageInfo(e.stage, e.date, today())} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>
    </Page>
  );
}
