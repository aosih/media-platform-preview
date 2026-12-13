import { DEMO_TODAY } from "./config";

const H = "ar-SA-u-ca-islamic-umalqura-nu-latn";
const G = "ar-SA-u-ca-gregory-nu-latn";

export const toDate = (iso: string) => new Date(iso + "T12:00:00");

export const iso = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

export const addDays = (isoStr: string, n: number) => {
  const d = toDate(isoStr);
  d.setDate(d.getDate() + n);
  return iso(d);
};

export const today = () => DEMO_TODAY;

export const daysFromToday = (isoStr: string) =>
  Math.round((toDate(isoStr).getTime() - toDate(DEMO_TODAY).getTime()) / 86400000);

const fmt = (loc: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(loc, o);

/** 5 رجب 1448 */
export const hijri = (isoStr: string, withYear = true) =>
  fmt(H, withYear ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: "long" })
    .format(toDate(isoStr))
    .replace(" هـ", "");

/** 14 ديسمبر 2026 */
export const greg = (isoStr: string, withYear = true) =>
  fmt(G, withYear ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: "long" }).format(
    toDate(isoStr)
  );

export const weekday = (isoStr: string) => fmt(G, { weekday: "long" }).format(toDate(isoStr));

export const hijriParts = (isoStr: string) => {
  const parts = fmt("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" }).formatToParts(
    toDate(isoStr)
  );
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { d: get("day"), m: get("month"), y: get("year") };
};

export const hijriMonthName = (isoStr: string) => fmt(H, { month: "long" }).format(toDate(isoStr));
export const gregMonthName = (isoStr: string) => fmt(G, { month: "long", year: "numeric" }).format(toDate(isoStr));

export const relDay = (isoStr: string) => {
  const n = daysFromToday(isoStr);
  if (n === 0) return "الليلة";
  if (n === 1) return "بكرة";
  if (n === -1) return "أمس";
  if (n > 1 && n <= 10) return `بعد ${n} أيام`;
  if (n < -1 && n >= -10) return `قبل ${-n} أيام`;
  if (n > 10) return `بعد ${n} يوم`;
  return `قبل ${-n} يوم`;
};

export const money = (n: number) => new Intl.NumberFormat("en-US").format(Math.round(n));
export const num = money;
