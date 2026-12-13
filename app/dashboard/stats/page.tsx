"use client";

import { COVERAGES, VISITS } from "@/lib/data";
import { Page, PageHead } from "@/components/dash/DashShell";
import { Num } from "@/components/ui";

export default function Stats() {
  const max = Math.max(...VISITS.week.map((d) => d.v));
  const f = VISITS.funnel;
  const steps = [
    { k: "زاروا الموقع", n: f.visits },
    { k: "فتحوا نموذج الحجز", n: f.formOpened },
    { k: "أرسلوا طلب", n: f.sent },
    { k: "صار حجز مؤكد", n: f.confirmed },
  ];
  const top = [...COVERAGES].sort((a, b) => b.views - a.views).slice(0, 5);

  return (
    <Page>
      <PageHead title="الإحصائيات" sub="آخر 7 أيام" />
      <p className="text-[17px] m-0 mb-6">
        موقعك جاب <Num className="font-semibold">{f.sent}</Num> طلب هالأسبوع، تأكد منها <Num className="font-semibold">{f.confirmed}</Num>. أكثر
        زوارك من سناب، وأعلى يوم الخميس.
      </p>

      <div className="grid lg:grid-cols-2 gap-5 items-start">
        <section className="card p-5">
          <h2 className="text-[17px] font-semibold m-0 mb-5">الزيارات</h2>
          <div className="flex items-end gap-2 h-[180px]" aria-label="الزيارات اليومية">
            {VISITS.week.map((d) => (
              <div key={d.d} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className="num text-[13px] text-muted">{d.v}</span>
                <div className="w-full rounded-t-[6px] bg-accent" style={{ height: `${(d.v / max) * 100}%`, opacity: d.v === max ? 1 : 0.55 }} />
                <span className="text-[13px] text-muted">{d.d.replace("ال", "")}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-5">
          <h2 className="text-[17px] font-semibold m-0 mb-5">من الزيارة للحجز</h2>
          <ul className="m-0 p-0 list-none space-y-4">
            {steps.map((s) => (
              <li key={s.k}>
                <div className="flex justify-between text-[15px] mb-1.5">
                  <span>{s.k}</span>
                  <Num className="font-semibold">{s.n.toLocaleString("en-US")}</Num>
                </div>
                <div className="h-2 rounded-full bg-white/10">
                  <div className="h-2 rounded-full bg-accent" style={{ width: `${Math.max(2, (s.n / f.visits) * 100)}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-5">
          <h2 className="text-[17px] font-semibold m-0 mb-4">من وين جوا</h2>
          <ul className="m-0 p-0 list-none space-y-3">
            {VISITS.sources.map((s) => (
              <li key={s.label} className="flex items-center gap-3 text-[15px]">
                <span className="w-[80px]">{s.label}</span>
                <div className="flex-1 h-2 rounded-full bg-white/10">
                  <div className="h-2 rounded-full bg-accent" style={{ width: `${s.n}%` }} />
                </div>
                <span className="num text-muted w-[44px] text-end">{s.n}%</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-5">
          <h2 className="text-[17px] font-semibold m-0 mb-3">أكثر التغطيات مشاهدة</h2>
          <ol className="m-0 p-0 list-none divide-y divide-[var(--line)]">
            {top.map((c, i) => (
              <li key={c.slug} className="flex items-center gap-3 py-3 text-[15px]">
                <span className="num text-muted w-5">{i + 1}</span>
                <span className="flex-1">{c.title}</span>
                <Num className="text-muted">{c.views.toLocaleString("en-US")}</Num>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </Page>
  );
}
