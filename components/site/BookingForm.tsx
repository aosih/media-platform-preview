"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Send } from "lucide-react";
import { EVENT_TYPES, type EventType } from "@/lib/data";
import { TENANT } from "@/lib/config";
import { greg, hijri, today, weekday } from "@/lib/date";
import { useSiteRequests } from "@/lib/store";
import { waLink } from "@/lib/util";
import { Sheet } from "@/components/Sheet";

const CITIES = ["الطائف", "تربة", "رنية", "الخرمة", "مكة", "جدة", "الرياض"];
const TYPES: EventType[] = EVENT_TYPES;

export function BookingForm({ preset }: { preset?: Partial<{ type: EventType }> }) {
  const [, setRequests] = useSiteRequests();
  const [f, setF] = useState({
    name: "",
    phone: "",
    type: (preset?.type ?? "") as EventType | "",
    date: "",
    city: "",
    venue: "",
    notes: "",
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  const message = useMemo(() => {
    const lines = [
      "السلام عليكم، أبغى أحجز تغطية:",
      `• الاسم: ${f.name}`,
      `• المناسبة: ${f.type}`,
      f.date ? `• التاريخ: ${weekday(f.date)} ${hijri(f.date)} (${greg(f.date)})` : "",
      `• المكان: ${[f.city, f.venue].filter(Boolean).join(" — ")}`,
      f.notes ? `• ملاحظات: ${f.notes}` : "",
      `(من موقع ${TENANT.domain})`,
    ];
    return lines.filter(Boolean).join("\n");
  }, [f]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const miss: string[] = [];
    if (!f.name.trim()) miss.push("name");
    if (!/^0?5\d{8}$/.test(f.phone.replace(/\s/g, ""))) miss.push("phone");
    if (!f.type) miss.push("type");
    if (!f.date) miss.push("date");
    if (!f.city.trim()) miss.push("city");
    setErrors(miss);
    if (miss.length) return;
    setRequests((prev) => [
      {
        id: `L${Date.now()}`,
        name: f.name.trim(),
        phone: f.phone.trim(),
        type: f.type as EventType,
        date: f.date,
        city: f.city.trim(),
        venue: f.venue.trim(),
        notes: f.notes.trim(),
        source: "نموذج الموقع",
        createdAt: "الحين",
        status: "جديد",
        local: true,
      },
      ...prev,
    ]);
    setSent(true);
  };

  const err = (k: string) => errors.includes(k);

  return (
    <>
      <form onSubmit={submit} noValidate className="grid gap-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="الاسم" error={err("name") ? "اكتب اسمك" : ""}>
            <input className="input" value={f.name} onChange={set("name")} placeholder="مثال: أبو فيصل" autoComplete="name" />
          </Field>
          <Field label="رقم الجوال" error={err("phone") ? "رقم سعودي يبدأ بـ 05" : ""}>
            <input
              className="input text-start"
              dir="ltr"
              inputMode="tel"
              value={f.phone}
              onChange={set("phone")}
              placeholder="05XXXXXXXX"
              autoComplete="tel"
            />
          </Field>
        </div>

        <fieldset className="m-0 p-0 border-0">
          <legend className="label mb-2">نوع المناسبة</legend>
          <div className="flex flex-wrap gap-2">
            {TYPES.map((t) => (
              <button
                type="button"
                key={t}
                className="chip"
                data-on={f.type === t}
                aria-pressed={f.type === t}
                onClick={() => setF((p) => ({ ...p, type: t }))}
              >
                {t}
              </button>
            ))}
          </div>
          {err("type") && <p className="text-bad text-[13px] mt-2 mb-0">اختر نوع المناسبة</p>}
        </fieldset>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="تاريخ المناسبة" error={err("date") ? "حدد التاريخ" : ""}>
            <input className="input" type="date" min={today()} value={f.date} onChange={set("date")} />
            {f.date && (
              <p className="text-[14px] mt-2 mb-0 text-muted">
                يوافق <span className="text-text font-medium">{weekday(f.date)} {hijri(f.date)}</span>
              </p>
            )}
          </Field>
          <Field label="المدينة" error={err("city") ? "اكتب المدينة" : ""}>
            <input className="input" list="cities" value={f.city} onChange={set("city")} placeholder="الطائف" />
            <datalist id="cities">
              {CITIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </Field>
        </div>

        <Field label="القاعة أو المكان (اختياري)">
          <input className="input" value={f.venue} onChange={set("venue")} placeholder="مثال: قاعة الماسة" />
        </Field>
        <Field label="ملاحظات (اختياري)">
          <textarea
            className="input min-h-[88px] resize-y"
            value={f.notes}
            onChange={set("notes")}
            placeholder="وقت الحفل، عدد الساعات، تبون درون؟"
          />
        </Field>

        <button type="submit" className="btn btn-accent w-full sm:w-auto sm:justify-self-start">
          <Send size={18} aria-hidden="true" />
          أرسل الطلب عبر واتساب
        </button>
        <p className="label m-0">السعر والباقة نتفق عليها مباشرة في الواتساب.</p>
      </form>

      <Sheet open={sent} onClose={() => setSent(false)} title="طلبك وصل">
        <div className="flex items-start gap-3 mb-4">
          <CheckCircle2 className="text-good flex-none mt-0.5" size={22} aria-hidden="true" />
          <p className="m-0 text-[15px]">
            انحفظ طلبك عند {TENANT.shortName} حتى لو ما أرسلت الرسالة. كمّل في الواتساب عشان تتفقون على التفاصيل.
          </p>
        </div>
        <div className="rounded-[14px] p-4 mb-4 text-[15px] whitespace-pre-line leading-7" style={{ background: "#0b3b33", color: "#e9fff6" }}>
          {message}
        </div>
        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn w-full mb-2" style={{ background: "#25D366", color: "#062b16" }}>
          افتح واتساب وأرسل
        </a>
        <Link href="/dashboard/requests/" className="btn btn-ghost w-full">
          شوف الطلب في لوحة التحكم (للمعاينة)
        </Link>
      </Sheet>
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2">
      <span className="label">{label}</span>
      {children}
      {error && <span className="text-bad text-[13px]">{error}</span>}
    </label>
  );
}
