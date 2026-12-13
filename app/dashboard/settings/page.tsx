"use client";

import Link from "next/link";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { ACCENTS, TENANT } from "@/lib/config";
import { useAccent, useLocal } from "@/lib/store";
import { Page, PageHead } from "@/components/dash/DashShell";
import { Logo } from "@/components/Logo";

const BOOKING = [
  { k: "form-wa", label: "نموذج ثم واتساب", sub: "الطلب ينحفظ عندك ويكمل العميل بالواتساب" },
  { k: "wa", label: "واتساب مباشر", sub: "زر واحد يفتح المحادثة" },
  { k: "inside", label: "داخل النظام فقط", sub: "تستقبل الطلب وترد عليه من اللوحة" },
];

const SECTIONS = [
  { k: "schedule", label: "جدول المناسبات", def: true },
  { k: "stats", label: "الإنجازات والأرقام", def: true },
  { k: "reviews", label: "التقييمات", def: true },
  { k: "partners", label: "الشركاء والرعاة", def: true },
];

export default function Settings() {
  const [accent, setAccent] = useAccent();
  const [booking, setBooking] = useLocal("booking-mode", "form-wa");
  const [sections, setSections] = useLocal<Record<string, boolean>>("sections", {});

  return (
    <Page>
      <PageHead
        title="إعدادات الموقع"
        sub="كل شي في موقعك يتعدل من هنا بدون ما ترجع لأحد."
        action={
          <Link href="/site/" className="btn btn-white">
            افتح موقعي <ExternalLink size={16} aria-hidden="true" />
          </Link>
        }
      />

      <div className="grid lg:grid-cols-2 gap-5 items-start">
        <section className="card p-5 grid gap-5">
          <h2 className="text-[17px] font-semibold m-0">الهوية</h2>
          <div className="flex items-center gap-4">
            <span className="rounded-[14px] p-3" style={{ background: TENANT.brand }}>
              <Logo h={64} variant="color" />
            </span>
            <div>
              <div className="font-semibold text-[18px]">{TENANT.title}</div>
              <div className="text-muted text-[15px]">{TENANT.tagline}</div>
              <div className="label mt-1">
                لون الخلفية <span className="num">{TENANT.brand}</span>
              </div>
            </div>
          </div>
          <fieldset className="m-0 p-0 border-0">
            <legend className="label mb-3">لون الهوية — يتغير في الموقع والتصاميم وصفحات العملاء</legend>
            <div className="flex flex-wrap items-center gap-3">
              {ACCENTS.map((c) => (
                <button
                  key={c}
                  onClick={() => setAccent(c)}
                  aria-pressed={accent === c}
                  aria-label={`اللون ${c}`}
                  className="w-11 h-11 rounded-full grid place-items-center"
                  style={{ background: c, outline: accent === c ? "2px solid #fff" : "none", outlineOffset: 3 }}
                />
              ))}
              <label className="flex items-center gap-2 label">
                <input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} className="w-11 h-11 rounded-full bg-transparent border-0 p-0" aria-label="لون مخصص" />
                مخصص
              </label>
            </div>
          </fieldset>
          <label className="grid gap-2">
            <span className="label">النبذة</span>
            <textarea className="input min-h-[96px]" defaultValue={TENANT.bio} />
          </label>
        </section>

        <section className="card p-5 grid gap-4">
          <h2 className="text-[17px] font-semibold m-0">الدومين</h2>
          <div className="card-2 p-4 flex items-center gap-3">
            <CheckCircle2 size={20} className="text-good" aria-hidden="true" />
            <div className="flex-1">
              <div className="num font-semibold">{TENANT.domain}</div>
              <div className="label">متصل · شهادة أمان فعالة</div>
            </div>
          </div>
          <h2 className="text-[17px] font-semibold m-0 mt-2">الربط</h2>
          {[
            { k: "قوقل درايف", s: "حفظ الصور والفيديو الأصلي وتسليمها" },
            { k: "يوتيوب", s: "عرض الفيديوهات في الموقع" },
          ].map((x) => (
            <div key={x.k} className="card-2 p-4 flex items-center gap-3">
              <CheckCircle2 size={20} className="text-good" aria-hidden="true" />
              <div className="flex-1">
                <div className="font-semibold">{x.k}</div>
                <div className="label">{x.s}</div>
              </div>
              <span className="tag">متصل</span>
            </div>
          ))}
        </section>

        <section className="card p-5">
          <h2 className="text-[17px] font-semibold m-0 mb-4">طريقة الحجز</h2>
          <div className="grid gap-2" role="radiogroup">
            {BOOKING.map((b) => (
              <label key={b.k} className={`card-2 p-4 flex items-start gap-3 cursor-pointer ${booking === b.k ? "ring-1 ring-[var(--accent)]" : ""}`}>
                <input type="radio" name="booking" checked={booking === b.k} onChange={() => setBooking(b.k)} className="accent-[var(--accent)] w-4 h-4 mt-1.5" />
                <span>
                  <span className="block font-semibold">{b.label}</span>
                  <span className="label">{b.sub}</span>
                </span>
              </label>
            ))}
          </div>
        </section>

        <section className="card p-5">
          <h2 className="text-[17px] font-semibold m-0 mb-4">أقسام الموقع</h2>
          <ul className="m-0 p-0 list-none divide-y divide-[var(--line)]">
            {SECTIONS.map((s) => {
              const on = sections[s.k] ?? s.def;
              return (
                <li key={s.k}>
                  <label className="flex items-center justify-between gap-3 py-3 min-h-11 cursor-pointer">
                    <span>
                      {s.label}
                    </span>
                    <input
                      type="checkbox"
                      role="switch"
                      checked={on}
                      onChange={() => setSections((p) => ({ ...p, [s.k]: !on }))}
                      className="w-11 h-6 accent-[var(--accent)]"
                    />
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </Page>
  );
}
