"use client";

import { EVENTS, GENERAL_EXPENSES, MONTHS, remaining } from "@/lib/data";
import { hijri } from "@/lib/date";
import { owedTotal } from "@/lib/insights";
import { Page, PageHead } from "@/components/dash/DashShell";
import { SAR } from "@/components/ui";

export default function Finance() {
  const cur = MONTHS[MONTHS.length - 1];
  const max = Math.max(...MONTHS.map((m) => m.income));
  const payments = EVENTS.flatMap((e) => e.payments.map((p) => ({ ...p, event: e.title })))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 8);
  const owed = EVENTS.filter((e) => e.stage >= 1 && e.stage <= 3 && remaining(e) > 0).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <Page>
      <PageHead title="المالية" sub="العربون والمتبقي والمصروفات والربح. الفلوس بينك وبين العميل، والنظام يرتبها لك." />

      <p className="text-[17px] m-0 mb-5">
        ربحك في رجب لين الحين <SAR n={cur.income - cur.expense} className="font-semibold" />، وباقي لك عند العملاء{" "}
        <SAR n={owedTotal()} className="font-semibold" />.
      </p>

      <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 m-0 mb-6">
        {[
          { k: "المستلم في رجب", n: cur.income },
          { k: "مصروفات رجب", n: cur.expense },
          { k: "صافي الربح", n: cur.income - cur.expense, c: "var(--good)" },
          { k: "عند العملاء", n: owedTotal(), c: "var(--warn)" },
        ].map((x) => (
          <div key={x.k} className="card p-4">
            <dd className="m-0 text-[22px] sm:text-[26px] font-semibold" style={x.c ? { color: x.c } : undefined}>
              <SAR n={x.n} unitClass="text-[0.6em] font-medium" />
            </dd>
            <dt className="label mt-1">{x.k}</dt>
          </div>
        ))}
      </dl>

      <div className="grid lg:grid-cols-2 gap-5 items-start">
        <section className="card p-5">
          <h2 className="text-[17px] font-semibold m-0 mb-5">آخر ثلاث أشهر</h2>
          <ul className="m-0 p-0 list-none space-y-5">
            {MONTHS.map((m) => (
              <li key={m.label}>
                <div className="flex justify-between text-[15px] mb-2">
                  <span>{m.label}</span>
                  <span className="text-muted">
                    ربح <SAR n={m.income - m.expense} />
                  </span>
                </div>
                <div className="h-3 rounded-full bg-white/10 relative overflow-hidden" aria-hidden="true">
                  <div className="absolute inset-y-0 start-0 rounded-full bg-accent" style={{ width: `${(m.income / max) * 100}%` }} />
                  <div className="absolute inset-y-0 start-0 rounded-full bg-[var(--bad)]" style={{ width: `${(m.expense / max) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <div className="flex gap-4 mt-5 label">
            <span className="inline-flex items-center gap-1.5">
              <span className="dot bg-accent" /> المستلم
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="dot" style={{ background: "var(--bad)" }} /> المصروفات
            </span>
          </div>
        </section>

        <section className="card p-5">
          <h2 className="text-[17px] font-semibold m-0 mb-3">متبقي عند العملاء</h2>
          <ul className="m-0 p-0 list-none divide-y divide-[var(--line)]">
            {owed.map((e) => (
              <li key={e.id} className="flex justify-between gap-3 py-3 text-[15px]">
                <span>
                  {e.title}
                  <span className="block text-[13px] text-muted">
                    {e.client.name} · {hijri(e.date)}
                  </span>
                </span>
                <SAR n={remaining(e)} className="font-semibold whitespace-nowrap" />
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-5">
          <h2 className="text-[17px] font-semibold m-0 mb-3">آخر الدفعات</h2>
          <ul className="m-0 p-0 list-none divide-y divide-[var(--line)]">
            {payments.map((p, i) => (
              <li key={i} className="flex justify-between gap-3 py-3 text-[15px]">
                <span>
                  {p.label}
                  <span className="block text-[13px] text-muted">
                    {p.event} · {hijri(p.date)}
                  </span>
                </span>
                <SAR n={p.amount} className="whitespace-nowrap" />
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-5">
          <h2 className="text-[17px] font-semibold m-0 mb-3">مصروفات عامة</h2>
          <ul className="m-0 p-0 list-none divide-y divide-[var(--line)]">
            {GENERAL_EXPENSES.map((x) => (
              <li key={x.label} className="flex justify-between gap-3 py-3 text-[15px]">
                <span>
                  {x.label}
                  <span className="block text-[13px] text-muted">{hijri(x.date)}</span>
                </span>
                <SAR n={x.amount} className="whitespace-nowrap" />
              </li>
            ))}
          </ul>
          <p className="label mt-3 mb-0">مصروفات كل مناسبة تنسجل داخل صفحتها.</p>
        </section>
      </div>
    </Page>
  );
}
