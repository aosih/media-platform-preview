"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CalendarDays,
  Camera,
  ExternalLink,
  Home,
  Inbox,
  LayoutGrid,
  Palette,
  PartyPopper,
  Settings,
  Users,
  Wallet,
} from "lucide-react";
import { PLATFORM, TENANT } from "@/lib/config";
import { REQUESTS } from "@/lib/data";
import { useReqStatus, useSiteRequests } from "@/lib/store";
import { Monogram } from "@/components/ui";
import { Sheet } from "@/components/Sheet";

export const NAV = [
  { href: "/dashboard/", label: "الرئيسية", Icon: Home },
  { href: "/dashboard/requests/", label: "طلبات الحجز", Icon: Inbox, badge: true },
  { href: "/dashboard/events/", label: "المناسبات", Icon: PartyPopper },
  { href: "/dashboard/calendar/", label: "التقويم", Icon: CalendarDays },
  { href: "/dashboard/coverages/", label: "التغطيات", Icon: Camera },
  { href: "/dashboard/finance/", label: "المالية", Icon: Wallet },
  { href: "/dashboard/studio/", label: "التصاميم", Icon: Palette },
  { href: "/dashboard/team/", label: "الفريق", Icon: Users },
  { href: "/dashboard/stats/", label: "الإحصائيات", Icon: BarChart3 },
  { href: "/dashboard/settings/", label: "إعدادات الموقع", Icon: Settings },
];

const TABS = ["/dashboard/", "/dashboard/requests/", "/dashboard/calendar/", "/dashboard/studio/"];

export function useNewCount() {
  const [local] = useSiteRequests();
  const [st] = useReqStatus();
  return [...local, ...REQUESTS].filter((r) => (st[r.id] ?? r.status) === "جديد").length;
}

export function DashShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [more, setMore] = useState(false);
  const newCount = useNewCount();
  const norm = path.endsWith("/") ? path : path + "/";
  const active = (href: string) => (href === "/dashboard/" ? norm === href : norm.startsWith(href));

  return (
    <div className="min-h-dvh lg:flex">
      {/* الشريط الجانبي */}
      <aside className="hidden lg:flex flex-col w-[256px] flex-none border-e hairline sticky top-0 h-dvh p-4">
        <Link href="/" className="flex items-center gap-2 px-2 mb-6 mt-1">
          <span className="font-display text-[22px] font-bold">{PLATFORM.name}</span>
          <span className="label">معاينة</span>
        </Link>
        <nav className="flex flex-col gap-0.5" aria-label="لوحة التحكم">
          {NAV.map(({ href, label, Icon, badge }) => (
            <Link
              key={href}
              href={href}
              aria-current={active(href) ? "page" : undefined}
              className={`flex items-center gap-3 px-3 min-h-11 rounded-[10px] text-[15px] ${
                active(href) ? "bg-white/[.08] text-text font-semibold" : "text-muted hover:text-text"
              }`}
            >
              <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
              {label}
              {badge && newCount > 0 && (
                <span className="ms-auto num text-[13px] font-semibold rounded-full px-2 bg-accent text-on-accent">{newCount}</span>
              )}
            </Link>
          ))}
        </nav>
        <div className="mt-auto card-2 p-3 flex items-center gap-3">
          <Monogram letter={TENANT.initial} size={36} />
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-[15px]">{TENANT.name}</div>
            <Link href="/site/" className="label inline-flex items-center gap-1 hover:text-text">
              <span className="num">{TENANT.domain}</span> <ExternalLink size={12} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0 pb-[88px] lg:pb-0">
        {/* شريط الجوال العلوي */}
        <div className="lg:hidden flex items-center gap-3 px-4 h-14 border-b hairline sticky top-0 z-30 bg-[rgba(14,17,19,.9)] backdrop-blur-md">
          <Monogram letter={TENANT.initial} size={30} />
          <span className="font-semibold">{TENANT.name}</span>
          <Link href="/site/" className="ms-auto btn btn-ghost btn-sm">
            موقعي <ExternalLink size={14} aria-hidden="true" />
          </Link>
        </div>
        {children}
      </div>

      {/* تبويبات الجوال */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t hairline bg-[rgba(14,17,19,.94)] backdrop-blur-md" aria-label="لوحة التحكم">
        <div className="grid grid-cols-5 h-[72px] pb-[env(safe-area-inset-bottom)]">
          {NAV.filter((n) => TABS.includes(n.href)).map(({ href, label, Icon, badge }) => (
            <Link
              key={href}
              href={href}
              aria-current={active(href) ? "page" : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 text-[13px] ${active(href) ? "text-text font-semibold" : "text-muted"}`}
            >
              <Icon size={21} strokeWidth={active(href) ? 2.2 : 1.75} aria-hidden="true" />
              {label === "طلبات الحجز" ? "الطلبات" : label}
              {badge && newCount > 0 && (
                <span style={{ left: "calc(50% + 6px)" }} className="absolute top-2.5 num text-[11px] leading-4 font-bold rounded-full min-w-4 px-1 text-center bg-accent text-on-accent">
                  {newCount}
                </span>
              )}
            </Link>
          ))}
          <button className="flex flex-col items-center justify-center gap-1 text-[13px] text-muted" onClick={() => setMore(true)}>
            <LayoutGrid size={21} strokeWidth={1.75} aria-hidden="true" />
            المزيد
          </button>
        </div>
      </nav>

      <Sheet open={more} onClose={() => setMore(false)} title="المزيد">
        <div className="grid grid-cols-3 gap-2">
          {NAV.filter((n) => !TABS.includes(n.href)).map(({ href, label, Icon }) => (
            <Link key={href} href={href} onClick={() => setMore(false)} className="card-2 p-3 flex flex-col items-center gap-2 text-center text-[14px]">
              <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
              {label}
            </Link>
          ))}
        </div>
      </Sheet>
    </div>
  );
}

export function PageHead({ title, sub, action }: { title: string; sub?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
      <div>
        <h1 className="text-[26px] sm:text-[28px] font-bold m-0 leading-tight">{title}</h1>
        {sub && <p className="text-muted m-0 mt-1">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function Page({ children }: { children: React.ReactNode }) {
  return <main className="max-w-[1180px] mx-auto px-4 sm:px-6 py-6 sm:py-8">{children}</main>;
}
