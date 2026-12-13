import { EVENTS, remaining, type BookingRequest, type Ev } from "./data";
import { daysFromToday, today } from "./date";

export const clashes = (date: string) => EVENTS.filter((e) => e.date === date && e.stage >= 1 && e.stage <= 2);

export const upcoming = (days = 400) =>
  EVENTS.filter((e) => e.date >= today() && daysFromToday(e.date) <= days).sort((a, b) => a.date.localeCompare(b.date));

export const awaitingDelivery = () => EVENTS.filter((e) => e.stage === 3);

export const lateDelivery = (e: Ev) => !!e.deliverBy && e.deliverBy < today() && e.stage === 3;

export const owedTotal = () => EVENTS.filter((e) => e.stage >= 1 && e.stage <= 3).reduce((s, e) => s + remaining(e), 0);

export type Alert = { id: string; tone: "bad" | "warn" | "accent"; title: string; sub: string; href?: string; wa?: { phone: string; text: string } };

export function buildAlerts(requests: BookingRequest[], status: Record<string, string>): Alert[] {
  const out: Alert[] = [];
  const reqs = requests.filter((r) => (status[r.id] ?? r.status) === "جديد");
  for (const r of reqs) {
    const c = clashes(r.date)[0];
    if (c) {
      out.push({
        id: `clash-${r.id}`,
        tone: "bad",
        title: `طلب ${r.name} يتعارض مع ${c.title}`,
        sub: `نفس اليوم، و${c.city === r.city ? "نفس المدينة" : `ذاك في ${c.city}`}. قرّر قبل ترد.`,
        href: "/dashboard/requests/",
      });
    }
  }
  if (reqs.length) {
    out.push({
      id: "new-req",
      tone: "accent",
      title: reqs.length === 1 ? "طلب جديد ينتظر ردك" : reqs.length === 2 ? "طلبين ينتظرون ردك" : `${reqs.length} طلبات تنتظر ردك`,
      sub: reqs.slice(0, 2).map((r) => `${r.name} (${r.type})`).join("، "),
      href: "/dashboard/requests/",
    });
  }
  for (const e of EVENTS.filter(lateDelivery)) {
    out.push({
      id: `late-${e.id}`,
      tone: "bad",
      title: `تسليم ${e.title} متأخر`,
      sub: `موعده كان ${-daysFromToday(e.deliverBy!) === 1 ? "أمس" : `قبل ${-daysFromToday(e.deliverBy!)} أيام`}. باقي: ${e.tasks.filter((t) => !t.done).map((t) => t.title).join("، ") || "المراجعة"}`,
      href: `/dashboard/events/${e.id}/`,
    });
  }
  for (const e of upcoming(7)) {
    const r = remaining(e);
    if (e.payments.length === 0) {
      out.push({ id: `dep-${e.id}`, tone: "warn", title: `عربون ${e.title} ما وصل`, sub: "المناسبة قريبة والحجز بدون عربون", href: `/dashboard/events/${e.id}/` });
    } else if (r > 0 && daysFromToday(e.date) <= 4 && daysFromToday(e.date) > 0) {
      out.push({
        id: `owe-${e.id}`,
        tone: "warn",
        title: `متبقي ${r.toLocaleString("en-US")} ر.س عند ${e.client.name}`,
        sub: `${e.title} بعد ${daysFromToday(e.date)} أيام`,
        wa: { phone: "", text: `هلا ${e.client.name}، تذكير لطيف بالمتبقي (${r} ريال) لتغطية ${e.title}. الله يتمم على خير.` },
      });
    }
  }
  for (const e of EVENTS.filter((x) => x.stage === 1 && x.payments.length === 0 && daysFromToday(x.date) > 7)) {
    out.push({ id: `dep-${e.id}`, tone: "warn", title: `عربون ${e.title} ما وصل`, sub: `المناسبة بعد ${daysFromToday(e.date)} يوم`, href: `/dashboard/events/${e.id}/` });
  }
  return out;
}
