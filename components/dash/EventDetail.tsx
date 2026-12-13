"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckSquare, FileText, Megaphone, MessageCircle, Plus, Printer, Square } from "lucide-react";
import { PACKAGES, STAGES, TEAM, coverageBySlug, teamName, type Ev, type Stage, type Visibility } from "@/lib/data";
import { TENANT } from "@/lib/config";
import { greg, hijri, relDay, today, weekday } from "@/lib/date";
import { useLocal } from "@/lib/store";
import { waLink } from "@/lib/util";
import { Page } from "@/components/dash/DashShell";
import { CopyButton } from "@/components/CopyButton";
import { QR } from "@/components/QR";
import { SAR, StatusPill, stageInfo } from "@/components/ui";

const TABS = ["نظرة عامة", "المالية", "الفريق والمهام", "التغطية والملفات", "العقد وعرض السعر"] as const;
const GUEST: Record<string, string> = { e04: "sultan", e10: "turki", e21: "faisal" };
const CLIENT: Record<string, string> = { e04: "sultan", e10: "turki" };

export function EventDetail({ ev }: { ev: Ev }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("نظرة عامة");
  const [stage, setStage] = useLocal<Stage>(`stage-${ev.id}`, ev.stage);
  const [extraPay, setExtraPay] = useLocal<{ label: string; amount: number; date: string }[]>(`pay-${ev.id}`, []);
  const [extraExp, setExtraExp] = useLocal<{ label: string; amount: number }[]>(`exp-${ev.id}`, []);
  const [tasks, setTasks] = useLocal(`tasks-${ev.id}`, ev.tasks);
  const [vis, setVis] = useLocal<Visibility>(`vis-${ev.id}`, ev.coverage ? coverageBySlug(ev.coverage)?.visibility ?? "للعميل فقط" : "للعميل فقط");

  const payments = [...ev.payments, ...extraPay];
  const expenses = [...ev.expenses, ...extraExp];
  const paidSum = payments.reduce((s, p) => s + p.amount, 0);
  const left = Math.max(0, ev.price - paidSum);
  const spentSum = expenses.reduce((s, x) => s + x.amount, 0);
  const pkg = PACKAGES.find((p) => p.id === ev.packageId);
  const s = stageInfo(stage, ev.date, today());

  return (
    <Page>
      <Link href="/dashboard/events/" className="inline-flex items-center gap-1 text-[15px] text-muted mb-4 no-print">
        <ArrowRight size={16} aria-hidden="true" /> المناسبات
      </Link>

      <header className="flex flex-wrap items-start justify-between gap-4 mb-5 no-print">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="tag">{ev.type}</span>
            <StatusPill {...s} />
          </div>
          <h1 className="text-[26px] sm:text-[30px] font-bold m-0 leading-tight">{ev.title}</h1>
          <p className="text-muted m-0 mt-1">
            {weekday(ev.date)} {hijri(ev.date)} · {greg(ev.date)} · {ev.time} · {relDay(ev.date)}
          </p>
        </div>
        <div className="flex gap-2">
          <a
            className="btn btn-sm"
            style={{ background: "#25D366", color: "#062b16" }}
            href={waLink(`هلا ${ev.client.name}، معك ${TENANT.shortName} بخصوص ${ev.title}.`, "")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} aria-hidden="true" /> واتساب العميل
          </a>
          <Link href={`/dashboard/studio/?event=${ev.id}`} className="btn btn-ghost btn-sm">
            <Megaphone size={16} aria-hidden="true" /> صمّم إعلان
          </Link>
        </div>
      </header>

      {/* المراحل — قابلة للضغط */}
      <section className="card p-4 sm:p-5 mb-5 no-print" aria-label="مراحل العمل">
        <h2 className="text-[16px] font-semibold m-0">مراحل العمل</h2>
        <p className="label m-0 mb-3">اضغط المرحلة لتحديثها، والعميل يشوفها في صفحته.</p>
        <ol className="grid grid-cols-5 gap-1.5 m-0 p-0 list-none">
          {STAGES.map((name, i) => {
            const done = i <= stage;
            return (
              <li key={name}>
                <button
                  className="w-full text-start rounded-[10px] p-2 min-h-11 hover:bg-white/[.04]"
                  aria-pressed={i === stage}
                  onClick={() => setStage(i as Stage)}
                >
                  <span className="block h-1.5 rounded-full mb-2" style={{ background: done ? "var(--accent)" : "rgba(255,255,255,.1)" }} />
                  <span className={`block text-[13px] leading-tight ${i === stage ? "font-semibold text-text" : "text-muted"}`}>{name}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="flex gap-2 scroll-x mb-5 no-print" role="tablist">
        {TABS.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} className="chip" data-on={tab === t} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>

      {tab === "نظرة عامة" && (
        <div className="grid md:grid-cols-2 gap-4">
          <section className="card p-5">
            <h2 className="text-[16px] font-semibold m-0 mb-4">التفاصيل</h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 m-0 text-[15px]">
              <dt className="label">العميل</dt>
              <dd className="m-0">{ev.client.name}</dd>
              <dt className="label">المكان</dt>
              <dd className="m-0">
                {ev.venue} — {ev.city}
              </dd>
              <dt className="label">الباقة</dt>
              <dd className="m-0">{pkg?.name}</dd>
              <dt className="label">الفريق</dt>
              <dd className="m-0">{ev.team.map(teamName).join("، ")}</dd>
              <dt className="label">المالية</dt>
              <dd className="m-0">
                <SAR n={ev.price} /> · متبقي <SAR n={left} />
              </dd>
              {ev.notes && (
                <>
                  <dt className="label">ملاحظات</dt>
                  <dd className="m-0">{ev.notes}</dd>
                </>
              )}
            </dl>
          </section>
          <section className="card p-5 flex flex-col sm:flex-row gap-5 items-center">
            <div className="flex-1">
              <h2 className="text-[16px] font-semibold m-0 mb-1">رمز المناسبة</h2>
              <p className="text-muted text-[15px] m-0 mb-3">
                للضيوف في الحفل: يشوفون التغطية لما تنزل، ويقدرون يحجزون لمناسباتهم.
              </p>
              {GUEST[ev.id] ? (
                <Link className="text-accent text-[15px]" href={`/guest/${GUEST[ev.id]}/`}>
                  افتح صفحة الضيوف
                </Link>
              ) : (
                <span className="label">ينتجهز تلقائيًا لكل مناسبة مؤكدة</span>
              )}
            </div>
            {GUEST[ev.id] && <QR path={`/guest/${GUEST[ev.id]}/`} size={120} label="رمز QR للمناسبة" />}
          </section>
        </div>
      )}

      {tab === "المالية" && (
        <div className="grid md:grid-cols-2 gap-4">
          <section className="card p-5">
            <dl className="grid grid-cols-3 gap-3 m-0 mb-5">
              <Fig k="المتفق عليه" n={ev.price} />
              <Fig k="المستلم" n={paidSum} />
              <Fig k="المتبقي" n={left} color={left ? "var(--warn)" : "var(--good)"} />
            </dl>
            <h3 className="label m-0 mb-2">الدفعات</h3>
            <ul className="m-0 p-0 list-none divide-y divide-[var(--line)]">
              {payments.length === 0 && <li className="py-3 text-muted text-[15px]">ما فيه دفعات مسجلة</li>}
              {payments.map((p, i) => (
                <li key={i} className="flex justify-between py-3 text-[15px]">
                  <span>
                    {p.label} <span className="text-muted text-[13px]">· {hijri(p.date)}</span>
                  </span>
                  <SAR n={p.amount} />
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-4">
              <QuickAdd
                label="سجّل دفعة"
                onAdd={(label, amount) => setExtraPay((p) => [...p, { label: label || "دفعة", amount, date: today() }])}
              />
              {left > 0 && (
                <a
                  className="btn btn-ghost btn-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={waLink(`هلا ${ev.client.name}، تذكير لطيف بالمتبقي (${left} ريال) لتغطية ${ev.title}.`, "")}
                >
                  ذكّر بالمتبقي
                </a>
              )}
            </div>
          </section>
          <section className="card p-5">
            <dl className="grid grid-cols-2 gap-3 m-0 mb-5">
              <Fig k="مصروفات المناسبة" n={spentSum} />
              <Fig k="ربح المناسبة" n={ev.price - spentSum} color="var(--good)" />
            </dl>
            <h3 className="label m-0 mb-2">المصروفات</h3>
            <ul className="m-0 p-0 list-none divide-y divide-[var(--line)]">
              {expenses.length === 0 && <li className="py-3 text-muted text-[15px]">ما فيه مصروفات</li>}
              {expenses.map((x, i) => (
                <li key={i} className="flex justify-between py-3 text-[15px]">
                  <span>{x.label}</span>
                  <SAR n={x.amount} />
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <QuickAdd label="سجّل مصروف" onAdd={(label, amount) => setExtraExp((p) => [...p, { label: label || "مصروف", amount }])} />
            </div>
          </section>
        </div>
      )}

      {tab === "الفريق والمهام" && (
        <section className="card p-5">
          <ul className="m-0 p-0 list-none grid sm:grid-cols-2 gap-2 mb-5">
            {ev.team.map((id) => {
              const m = TEAM.find((t) => t.id === id)!;
              return (
                <li key={id} className="card-2 p-3 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full grid place-items-center bg-white/10 font-semibold">{m.name[0]}</span>
                  <span>
                    <span className="block font-semibold">{m.name}</span>
                    <span className="label">{m.role}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <h3 className="label m-0 mb-2">المهام</h3>
          {tasks.length === 0 ? (
            <p className="text-muted m-0">ما فيه مهام. وزّع التصوير والمونتاج والتسليم من هنا.</p>
          ) : (
            <ul className="m-0 p-0 list-none">
              {tasks.map((t, i) => (
                <li key={i}>
                  <button
                    className="w-full flex items-center gap-3 py-3 min-h-11 text-start border-b hairline"
                    aria-pressed={t.done}
                    onClick={() => setTasks((p) => p.map((x, j) => (j === i ? { ...x, done: !x.done } : x)))}
                  >
                    {t.done ? <CheckSquare size={20} className="text-good" aria-hidden="true" /> : <Square size={20} className="text-faint" aria-hidden="true" />}
                    <span className={`flex-1 ${t.done ? "line-through text-muted" : ""}`}>{t.title}</span>
                    <span className="label">{teamName(t.who)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {tab === "التغطية والملفات" && (
        <div className="grid md:grid-cols-2 gap-4">
          <section className="card p-5 grid gap-4">
            <h2 className="text-[16px] font-semibold m-0">الملفات (من حسابك أنت)</h2>
            <label className="grid gap-2">
              <span className="label">مجلد قوقل درايف للصور والفيديو الأصلي</span>
              <input className="input num text-start" dir="ltr" defaultValue={ev.coverage ? "drive.google.com/drive/folders/1aB…" : ""} placeholder="الصق رابط المجلد" />
            </label>
            <label className="grid gap-2">
              <span className="label">فيديو يوتيوب (للعرض العام)</span>
              <input className="input num text-start" dir="ltr" defaultValue={ev.coverage ? "youtu.be/…" : ""} placeholder="الصق رابط الفيديو" />
            </label>
            <p className="label m-0">الملفات تبقى في حسابك، والمنصة تعرضها بس. عشان كذا ما فيه حد للمساحة.</p>
          </section>
          <section className="card p-5 grid gap-4 content-start">
            <h2 className="text-[16px] font-semibold m-0">مين يشوف التغطية؟</h2>
            <div className="grid gap-2" role="radiogroup">
              {(["عام", "للعميل فقط", "مخفي"] as Visibility[]).map((v) => (
                <label key={v} className={`card-2 p-3 flex items-center gap-3 cursor-pointer ${vis === v ? "ring-1 ring-[var(--accent)]" : ""}`}>
                  <input type="radio" name="vis" checked={vis === v} onChange={() => setVis(v)} className="accent-[var(--accent)] w-4 h-4" />
                  <span className="flex-1">{v}</span>
                  <span className="label">
                    {v === "عام" ? "في معرض الأعمال" : v === "للعميل فقط" ? "رابط خاص برمز" : "ما تظهر لأحد"}
                  </span>
                </label>
              ))}
            </div>
            {CLIENT[ev.id] && (
              <div className="card-2 p-3 flex items-center gap-3">
                <span className="flex-1 text-[15px]">
                  صفحة العميل · الرمز <span className="num">4821</span>
                </span>
                <Link href={`/client/${CLIENT[ev.id]}/`} className="btn btn-ghost btn-sm">
                  افتح
                </Link>
                <CopyButton text={`/client/${CLIENT[ev.id]}/`} />
              </div>
            )}
          </section>
        </div>
      )}

      {tab === "العقد وعرض السعر" && <QuoteDoc ev={ev} left={left} paidSum={paidSum} />}
    </Page>
  );
}

function Fig({ k, n, color }: { k: string; n: number; color?: string }) {
  return (
    <div>
      <dt className="label">{k}</dt>
      <dd className="m-0 text-[20px] font-semibold" style={color ? { color } : undefined}>
        <SAR n={n} unitClass="text-[0.7em] font-medium" />
      </dd>
    </div>
  );
}

function QuickAdd({ label, onAdd }: { label: string; onAdd: (label: string, amount: number) => void }) {
  const [open, setOpen] = useState(false);
  const [l, setL] = useState("");
  const [a, setA] = useState("");
  if (!open)
    return (
      <button className="btn btn-white btn-sm" onClick={() => setOpen(true)}>
        <Plus size={16} aria-hidden="true" /> {label}
      </button>
    );
  return (
    <form
      className="flex flex-wrap gap-2 w-full"
      onSubmit={(e) => {
        e.preventDefault();
        const n = Number(a);
        if (!n) return;
        onAdd(l, n);
        setL("");
        setA("");
        setOpen(false);
      }}
    >
      <input className="input !min-h-11 flex-1 min-w-[140px]" placeholder="البيان" value={l} onChange={(e) => setL(e.target.value)} aria-label="البيان" />
      <input className="input !min-h-11 w-[120px] num text-start" dir="ltr" inputMode="numeric" placeholder="0" value={a} onChange={(e) => setA(e.target.value)} aria-label="المبلغ" />
      <button className="btn btn-accent btn-sm !min-h-11" type="submit">
        حفظ
      </button>
    </form>
  );
}

function QuoteDoc({ ev, left, paidSum }: { ev: Ev; left: number; paidSum: number }) {
  const [kind, setKind] = useState<"عرض سعر" | "عقد تغطية">("عرض سعر");
  const pkg = PACKAGES.find((p) => p.id === ev.packageId);
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4 no-print">
        {(["عرض سعر", "عقد تغطية"] as const).map((k) => (
          <button key={k} className="chip" data-on={kind === k} onClick={() => setKind(k)}>
            <FileText size={16} aria-hidden="true" /> {k}
          </button>
        ))}
        <button className="btn btn-white btn-sm ms-auto" onClick={() => window.print()}>
          <Printer size={16} aria-hidden="true" /> تصدير PDF
        </button>
        <a
          className="btn btn-ghost btn-sm"
          target="_blank"
          rel="noopener noreferrer"
          href={waLink(`هلا ${ev.client.name}، أرسلت لك ${kind} لتغطية ${ev.title}.`, "")}
        >
          أرسل للعميل
        </a>
      </div>

      <article className="print-area bg-white text-[#16181a] rounded-[14px] p-6 sm:p-10 max-w-[760px] mx-auto shadow-xl">
        <header className="flex items-start justify-between gap-4 border-b border-[#e4e4e4] pb-5 mb-6">
          <div>
            <div className="font-display text-[26px] font-bold">{TENANT.name}</div>
            <div className="text-[14px] text-[#5b6066]">
              {TENANT.tagline} · <span className="num">{TENANT.domain}</span>
            </div>
          </div>
          <div className="text-end">
            <div className="text-[20px] font-bold">{kind}</div>
            <div className="text-[14px] text-[#5b6066]">
              رقم <span className="num">Q-1448-{ev.id.slice(1)}</span> · {hijri(today())}
            </div>
          </div>
        </header>

        <dl className="grid grid-cols-2 gap-4 text-[15px] m-0 mb-6">
          <div>
            <dt className="text-[13px] text-[#5b6066]">العميل</dt>
            <dd className="m-0 font-semibold">{ev.client.name}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-[#5b6066]">المناسبة</dt>
            <dd className="m-0 font-semibold">{ev.title}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-[#5b6066]">التاريخ</dt>
            <dd className="m-0">
              {weekday(ev.date)} {hijri(ev.date)} ({greg(ev.date)})
            </dd>
          </div>
          <div>
            <dt className="text-[13px] text-[#5b6066]">المكان</dt>
            <dd className="m-0">
              {ev.venue} — {ev.city}
            </dd>
          </div>
        </dl>

        <table className="w-full text-[15px] border-separate border-spacing-0 mb-6">
          <thead>
            <tr>
              <th scope="col" className="text-start font-semibold py-2 border-b border-[#e4e4e4]" style={{ width: "70%" }}>
                البند
              </th>
              <th scope="col" className="text-start font-semibold py-2 border-b border-[#e4e4e4]" style={{ width: "30%" }}>
                المبلغ
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="py-3 border-b border-[#eee]">
                {pkg?.name}
                <div className="text-[13px] text-[#5b6066]">{pkg?.items.join(" · ")}</div>
              </td>
              <td className="py-3 border-b border-[#eee]">
                <SAR n={ev.price} unitClass="text-[0.75em]" />
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" className="text-start py-2">
                المدفوع
              </th>
              <td className="py-2">
                <SAR n={paidSum} unitClass="text-[0.75em]" />
              </td>
            </tr>
            <tr>
              <th scope="row" className="text-start py-2">
                المتبقي
              </th>
              <td className="py-2 font-bold">
                <SAR n={left} unitClass="text-[0.75em]" />
              </td>
            </tr>
          </tfoot>
        </table>

        {kind === "عقد تغطية" ? (
          <ol className="text-[14px] leading-7 ps-5 m-0 mb-8 text-[#2a2d31]">
            <li>العربون يثبت الحجز ولا يسترد قبل المناسبة بأقل من 14 يوم.</li>
            <li>التسليم خلال 7 أيام عمل من تاريخ المناسبة عبر صفحة العميل الخاصة.</li>
            <li>نشر التغطية في معرض الأعمال بموافقة العميل فقط.</li>
            <li>التغطية خارج الطائف يضاف لها رسوم تنقل.</li>
          </ol>
        ) : (
          <p className="text-[14px] text-[#2a2d31] m-0 mb-8">العرض صالح 7 أيام. يثبت الحجز بدفع العربون.</p>
        )}

        <footer className="grid grid-cols-2 gap-8 text-[14px]">
          <div>
            <div className="text-[#5b6066] mb-8">توقيع {TENANT.shortName}</div>
            <div className="border-t border-[#ccc]" />
          </div>
          <div>
            <div className="text-[#5b6066] mb-8">توقيع العميل</div>
            <div className="border-t border-[#ccc]" />
          </div>
        </footer>
      </article>
    </div>
  );
}
