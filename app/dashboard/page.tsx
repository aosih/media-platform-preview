"use client";

import Link from "next/link";
import { ArrowLeft, CalendarPlus, Megaphone, Share2 } from "lucide-react";
import { REQUESTS, teamName } from "@/lib/data";
import { TENANT } from "@/lib/config";
import { greg, hijri, hijriMonthName, hijriParts, relDay, today, weekday } from "@/lib/date";
import { awaitingDelivery, buildAlerts, owedTotal, upcoming } from "@/lib/insights";
import { useReqStatus, useSiteRequests } from "@/lib/store";
import { waLink } from "@/lib/util";
import { Page } from "@/components/dash/DashShell";
import { SAR, StatusPill, stageInfo } from "@/components/ui";

export default function DashHome() {
  const [local] = useSiteRequests();
  const [st] = useReqStatus();
  const alerts = buildAlerts([...local, ...REQUESTS], st);
  const week = upcoming(7);
  const tonight = week.find((e) => e.date === today());
  const pending = awaitingDelivery();
  const newReq = [...local, ...REQUESTS].filter((r) => (st[r.id] ?? r.status) === "جديد").length;

  const verdict = [
    tonight ? `الليلة عندك ${tonight.title}` : "ما عندك مناسبة الليلة",
    `وهالأسبوع ${week.length} مناسبات`,
    newReq ? (newReq === 1 ? "وطلب جديد ينتظر ردك." : newReq === 2 ? "وطلبين ينتظرون ردك." : `و${newReq} طلبات تنتظر ردك.`) : ".",
  ].join("، ").replace("، .", ".");

  return (
    <Page>
      <p className="label m-0">
        {weekday(today())} {hijri(today())} · {greg(today())}
      </p>
      <h1 className="text-[28px] sm:text-[34px] font-black mt-1 mb-2">مساء الخير يا {TENANT.shortName}</h1>
      <p className="text-[17px] text-muted m-0 mb-6 max-w-[60ch]">{verdict}</p>

      <dl className="grid grid-cols-3 gap-3 m-0 mb-6">
        <Kpi label="مناسبات هالأسبوع" value={<span className="num">{week.length}</span>} />
        <Kpi label="متبقي عند العملاء" value={<SAR n={owedTotal()} />} />
        <Kpi label="تسليمات معلقة" value={<span className="num">{pending.length}</span>} />
      </dl>

      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6 items-start">
        <section>
          <h2 className="text-[18px] font-semibold m-0 mb-3">يحتاج انتباهك</h2>
          <ul className="card m-0 p-0 list-none divide-y divide-[var(--line)] overflow-hidden">
            {alerts.length === 0 && <li className="p-4 text-muted">كل شي تمام. ما فيه شي يحتاجك الحين.</li>}
            {alerts.map((a) => {
              const body = (
                <>
                  <span className="dot mt-2" style={{ background: `var(--${a.tone})` }} />
                  <span className="flex-1 min-w-0">
                    <span className="block font-semibold">{a.title}</span>
                    <span className="block text-[14px] text-muted">{a.sub}</span>
                  </span>
                </>
              );
              return (
                <li key={a.id}>
                  {a.wa ? (
                    <div className="flex items-start gap-3 p-4">
                      {body}
                      <a href={waLink(a.wa.text, a.wa.phone)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                        ذكّره
                      </a>
                    </div>
                  ) : (
                    <Link href={a.href ?? "#"} className="flex items-start gap-3 p-4 hover:bg-white/[.03]">
                      {body}
                      <ArrowLeft size={16} className="text-faint mt-1.5" aria-hidden="true" />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="grid grid-cols-3 gap-2 mt-4">
            <QuickAction href="/dashboard/requests/?add=1" Icon={CalendarPlus} label="مناسبة جديدة" />
            <QuickAction href={`/dashboard/studio/?event=${tonight?.id ?? week[0]?.id ?? ""}`} Icon={Megaphone} label="إعلان الليلة" />
            <QuickAction href="/dashboard/studio/?t=week" Icon={Share2} label="جدول الأسبوع" />
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[18px] font-semibold m-0">الأيام الجاية</h2>
            <Link href="/dashboard/calendar/" className="text-[14px] text-accent">
              التقويم
            </Link>
          </div>
          <ul className="m-0 p-0 list-none space-y-2">
            {upcoming(30)
              .slice(0, 6)
              .map((e) => {
                const h = hijriParts(e.date);
                const s = stageInfo(e.stage, e.date, today());
                return (
                  <li key={e.id}>
                    <Link href={`/dashboard/events/${e.id}/`} className="card flex items-center gap-4 p-3 pe-4 hover:bg-surface-2">
                      <div className="w-[58px] flex-none text-center card-2 py-2">
                        <div className="num text-[22px] font-semibold leading-none">{h.d}</div>
                        <div className="text-[13px] text-muted mt-1">{hijriMonthName(e.date)}</div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold">{e.title}</div>
                        <div className="text-[14px] text-muted">
                          {relDay(e.date)} · {e.city} · {e.team.map(teamName).join("، ")}
                        </div>
                      </div>
                      <StatusPill {...s} />
                    </Link>
                  </li>
                );
              })}
          </ul>
        </section>
      </div>
    </Page>
  );
}

function Kpi({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="card p-4">
      <dd className="m-0 text-[22px] sm:text-[30px] font-semibold leading-tight">{value}</dd>
      <dt className="label mt-1">{label}</dt>
    </div>
  );
}

function QuickAction({ href, Icon, label }: { href: string; Icon: React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>; label: string }) {
  return (
    <Link href={href} className="card-2 p-3 flex flex-col items-center gap-2 text-center text-[14px] font-medium hover:bg-white/[.06]">
      <Icon size={20} aria-hidden={true} />
      {label}
    </Link>
  );
}
