"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Circle, FolderOpen, Lock, Play, Star } from "lucide-react";
import type { Coverage, Ev } from "@/lib/data";
import { paid, remaining } from "@/lib/data";
import { TENANT } from "@/lib/config";
import { greg, hijri, weekday } from "@/lib/date";
import { useLocal } from "@/lib/store";
import { img, waLink } from "@/lib/util";
import { Gallery } from "@/components/Gallery";
import { QR } from "@/components/QR";
import { SAR, StageTrack } from "@/components/ui";
import { Logo } from "@/components/Logo";

const DEMO_CODE = "4821";

export function ClientPortal({ code, ev, cov, eta }: { code: string; ev: Ev; cov: Coverage; eta: string }) {
  const [ok, setOk] = useLocal<boolean>(`client-ok-${code}`, false);
  const [entry, setEntry] = useState("");
  const [bad, setBad] = useState(false);
  const [fav, setFav] = useLocal<string[]>(`fav-${code}`, []);
  const [consent, setConsent] = useLocal<boolean | null>(`consent-${code}`, null);
  const [rating, setRating] = useLocal<{ stars: number; text: string; sent: boolean }>(`rate-${code}`, { stars: 0, text: "", sent: false });
  const [note, setNote] = useState("");

  const delivered = ev.stage === 4;
  const items = [
    { label: "الصور (فوتوغراف ودرون)", ready: true },
    { label: "ريلز سناب — 3 مقاطع", ready: true },
    { label: "الفيلم الكامل", ready: delivered },
  ];

  if (!ok) {
    return (
      <main className="brand min-h-dvh grid place-items-center px-4">
        <div className="brand-bg" aria-hidden="true" />
        <form
          className="card p-6 w-full max-w-[380px] text-center"
          onSubmit={(e) => {
            e.preventDefault();
            if (entry.trim() === DEMO_CODE) setOk(true);
            else setBad(true);
          }}
        >
          <div className="flex justify-center">
            <Logo h={96} variant="color" />
          </div>
          <h1 className="text-[22px] font-semibold mt-4 mb-1">{ev.title}</h1>
          <p className="text-muted m-0 mb-5 text-[15px]">صفحة خاصة بأصحاب المناسبة. اكتب الرمز اللي وصلك من {TENANT.shortName}.</p>
          <label className="grid gap-2 text-start">
            <span className="label">رمز الدخول</span>
            <input
              className="input text-center num text-[20px] tracking-[0.3em]"
              inputMode="numeric"
              maxLength={6}
              value={entry}
              onChange={(e) => {
                setEntry(e.target.value);
                setBad(false);
              }}
              autoFocus
            />
          </label>
          {bad && <p className="text-bad text-[14px] mt-2 mb-0">الرمز غير صحيح</p>}
          <button className="btn btn-accent w-full mt-4" type="submit">
            <Lock size={16} aria-hidden="true" /> ادخل
          </button>
          <p className="label mt-4 mb-0">
            للمعاينة: الرمز <span className="num text-text">{DEMO_CODE}</span>
          </p>
        </form>
      </main>
    );
  }

  const toggleFav = (k: string) => setFav((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  const favMsg = `هلا ${TENANT.shortName}، هذي الصور اللي اخترناها من ${ev.title}: ${fav.map((k) => Number(k.split("-")[1]) + 1).join("، ")}`;

  return (
    <main className="brand max-w-[720px] mx-auto px-4 pb-16">
      <div className="brand-bg" aria-hidden="true" />
      <header className="flex items-center justify-between gap-3 py-4">
        <Logo h={52} />
        <div className="label">صفحة مناسبتكم الخاصة</div>
      </header>

      <section className="relative rounded-[20px] overflow-hidden mb-4">
        <img src={img(cov.img)} alt="" className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-black/20" />
        <div className="relative p-5 pt-24">
          <h1 className="font-display text-[30px] font-bold m-0 leading-tight">{ev.title}</h1>
          <p className="m-0 mt-1 text-[#d9dde0]">
            {weekday(ev.date)} {hijri(ev.date)} · {greg(ev.date)} · {ev.venue}
          </p>
        </div>
      </section>

      {/* المرحلة */}
      <section className="card p-5 mb-4">
        <div className="flex items-baseline justify-between gap-3 mb-4">
          <h2 className="text-[18px] font-semibold m-0">{delivered ? "تم التسليم كامل" : "تغطيتكم في المونتاج"}</h2>
          {!delivered && <span className="label whitespace-nowrap">المتوقع {greg(eta, false)}</span>}
        </div>
        <StageTrack stage={ev.stage} />
        <ul className="m-0 p-0 list-none mt-5 space-y-3">
          {items.map((i) => (
            <li key={i.label} className="flex items-center gap-3 text-[15px]">
              {i.ready ? (
                <CheckCircle2 size={20} className="text-good flex-none" aria-hidden="true" />
              ) : (
                <Circle size={20} className="text-faint flex-none" aria-hidden="true" />
              )}
              <span className={i.ready ? "" : "text-muted"}>{i.label}</span>
              <span className="label ms-auto">{i.ready ? "جاهز" : "قيد العمل"}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* الفيديو */}
      <section className="mb-4">
        <div className="relative aspect-video rounded-[20px] overflow-hidden card">
          <img src={img(ev.img)} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 grid place-items-center bg-black/35">
            <span className="w-14 h-14 rounded-full bg-white/90 text-[#111] grid place-items-center">
              <Play size={22} fill="currentColor" aria-hidden="true" />
            </span>
          </div>
          <span className="absolute bottom-3 start-3 tag !bg-black/60 !text-white">ريلز سناب · 3 مقاطع</span>
        </div>
      </section>

      {/* الصور والمفضلة */}
      <section className="card p-5 mb-4">
        <div className="flex items-center justify-between gap-3 mb-1">
          <h2 className="text-[18px] font-semibold m-0">صوركم</h2>
          <span className="label">
            اخترت <span className="num text-text">{fav.length}</span>
          </span>
        </div>
        <p className="text-muted text-[15px] mt-0 mb-4">اضغط القلب على الصور اللي تبونها بالألبوم المطبوع أو للنشر.</p>
        <Gallery photos={cov.photos} fav={fav} onFav={toggleFav} />
        <div className="flex flex-wrap gap-2 mt-4">
          <button className="btn btn-ghost" onClick={() => setNote("في النسخة الفعلية يفتح مجلد الصور الأصلية في قوقل درايف حق الإعلامي.")}>
            <FolderOpen size={18} aria-hidden="true" /> تحميل الصور الأصلية
          </button>
          {fav.length > 0 && (
            <a className="btn btn-accent" href={waLink(favMsg)} target="_blank" rel="noopener noreferrer">
              أرسل اختياري
            </a>
          )}
        </div>
        {note && <p className="label mt-3 mb-0">{note}</p>}
      </section>

      {/* الموافقة على النشر */}
      <section className="card p-5 mb-4">
        <h2 className="text-[18px] font-semibold m-0 mb-1">نشر التغطية في أعمال {TENANT.shortName}</h2>
        <p className="text-muted text-[15px] mt-0 mb-4">قراركم. لو ما وافقتوا تبقى التغطية خاصة لكم وما تظهر بالموقع.</p>
        <div className="grid grid-cols-2 gap-2">
          <button className="chip !min-h-11 justify-center" data-on={consent === true} aria-pressed={consent === true} onClick={() => setConsent(true)}>
            أوافق على النشر
          </button>
          <button className="chip !min-h-11 justify-center" data-on={consent === false} aria-pressed={consent === false} onClick={() => setConsent(false)}>
            خلّوها خاصة
          </button>
        </div>
      </section>

      {/* المبالغ */}
      <section className="card p-5 mb-4">
        <h2 className="text-[18px] font-semibold m-0 mb-4">المبالغ</h2>
        <dl className="grid grid-cols-3 gap-3 m-0">
          <div>
            <dt className="label">الإجمالي</dt>
            <dd className="m-0 text-[20px] font-semibold">
              <SAR n={ev.price} />
            </dd>
          </div>
          <div>
            <dt className="label">المدفوع</dt>
            <dd className="m-0 text-[20px] font-semibold">
              <SAR n={paid(ev)} />
            </dd>
          </div>
          <div>
            <dt className="label">المتبقي</dt>
            <dd className="m-0 text-[20px] font-semibold" style={{ color: remaining(ev) ? "var(--warn)" : "var(--good)" }}>
              <SAR n={remaining(ev)} unitClass="text-[0.75em] font-medium" />
            </dd>
          </div>
        </dl>
        {remaining(ev) > 0 && (
          <a
            className="btn btn-ghost mt-4"
            href={waLink(`هلا ${TENANT.shortName}، حوّلت المتبقي (${remaining(ev)} ريال) عن ${ev.title}. هذا الإيصال:`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            أرسل إيصال التحويل
          </a>
        )}
      </section>

      {/* QR الضيوف */}
      <section className="card p-5 mb-4 grid sm:grid-cols-[1fr_auto] gap-5 items-center">
        <div>
          <h2 className="text-[18px] font-semibold m-0 mb-1">رمز الضيوف</h2>
          <p className="text-muted text-[15px] m-0">
            شاركوه في القروب أو اطبعوه على الطاولات. الضيف يشوف الصور المسموح فيها فقط، بدون الملفات الخاصة.
          </p>
          <Link href={`/guest/${code}/`} className="text-accent text-[15px] inline-block mt-3">
            شوف وش يظهر للضيف
          </Link>
        </div>
        <QR path={`/guest/${code}/`} size={130} label="رمز QR لصفحة الضيوف" />
      </section>

      {/* التقييم */}
      <section className="card p-5">
        {rating.sent ? (
          <div className="text-center py-2">
            <CheckCircle2 className="text-good mx-auto mb-2" size={26} aria-hidden="true" />
            <p className="m-0 font-semibold">شكرًا على تقييمكم</p>
            <p className="label m-0 mt-1">يظهر في الموقع بعد موافقة {TENANT.shortName}.</p>
          </div>
        ) : (
          <>
            <h2 className="text-[18px] font-semibold m-0 mb-3">كيف كانت تجربتكم؟</h2>
            <div className="flex gap-1 mb-3" role="radiogroup" aria-label="التقييم">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  role="radio"
                  aria-checked={rating.stars === n}
                  aria-label={`${n} نجوم`}
                  className="w-11 h-11 grid place-items-center"
                  onClick={() => setRating((r) => ({ ...r, stars: n }))}
                >
                  <Star size={26} fill={n <= rating.stars ? "var(--accent)" : "none"} color={n <= rating.stars ? "var(--accent)" : "var(--faint)"} aria-hidden="true" />
                </button>
              ))}
            </div>
            <textarea
              className="input min-h-[80px] mb-3"
              placeholder="كلمة عن التغطية (اختياري)"
              value={rating.text}
              onChange={(e) => setRating((r) => ({ ...r, text: e.target.value }))}
              aria-label="نص التقييم"
            />
            <button className="btn btn-accent" disabled={!rating.stars} onClick={() => setRating((r) => ({ ...r, sent: true }))}>
              أرسل التقييم
            </button>
          </>
        )}
      </section>
    </main>
  );
}
