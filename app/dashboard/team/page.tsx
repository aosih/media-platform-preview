"use client";

import Link from "next/link";
import { EVENTS, TEAM } from "@/lib/data";
import { hijri, today } from "@/lib/date";
import { Page, PageHead } from "@/components/dash/DashShell";
import { Num } from "@/components/ui";

export default function Team() {
  const active = EVENTS.filter((e) => e.stage >= 1 && e.stage <= 3);
  return (
    <Page>
      <PageHead title="فريق العمل" sub="كل عضو يشوف المناسبات والمهام المسندة له بس. أنت تشوف كل شي." />
      <ul className="m-0 p-0 list-none grid sm:grid-cols-2 gap-3">
        {TEAM.map((m) => {
          const evs = active.filter((e) => e.team.includes(m.id)).sort((a, b) => a.date.localeCompare(b.date));
          const open = active.flatMap((e) => e.tasks.filter((t) => t.who === m.id && !t.done).map((t) => ({ ...t, ev: e })));
          return (
            <li key={m.id} className="card p-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-11 h-11 rounded-full grid place-items-center bg-white/10 font-semibold text-[18px]">{m.name[0]}</span>
                <div className="flex-1">
                  <div className="font-semibold">{m.name}</div>
                  <div className="label">
                    {m.role} · {m.perm}
                  </div>
                </div>
                <div className="text-center">
                  <div className="num text-[22px] font-semibold leading-none">{evs.filter((e) => e.date >= today()).length}</div>
                  <div className="label">قادمة</div>
                </div>
              </div>
              {open.length > 0 ? (
                <ul className="m-0 p-0 list-none space-y-2">
                  {open.map((t, i) => (
                    <li key={i} className="card-2 p-3 text-[15px] flex justify-between gap-3">
                      <span>{t.title}</span>
                      <Link href={`/dashboard/events/${t.ev.id}/`} className="text-muted text-[14px] whitespace-nowrap hover:text-text">
                        {t.ev.title.replace("حفل زواج ", "")}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted text-[15px] m-0">
                  ما عليه مهام مفتوحة.{" "}
                  {evs[0] && (
                    <>
                      أقرب مناسبة: {evs[0].title.replace("حفل ", "")} · {hijri(evs[0].date, false)}
                    </>
                  )}
                </p>
              )}
            </li>
          );
        })}
      </ul>
      <p className="label mt-4">
        عدد أعضاء الفريق <Num>{TEAM.length}</Num>. إضافة عضو ترسل له رابط دخول برقم جواله.
      </p>
    </Page>
  );
}
