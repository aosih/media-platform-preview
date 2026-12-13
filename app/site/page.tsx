import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TENANT } from "@/lib/config";
import { EVENTS, PARTNERS, REVIEWS, STATS } from "@/lib/data";
import { today } from "@/lib/date";
import { img } from "@/lib/util";
import { BookingForm } from "@/components/site/BookingForm";
import { Schedule } from "@/components/site/Schedule";
import { WorksGrid } from "@/components/site/WorksGrid";
import { CopyButton } from "@/components/CopyButton";
import { Num, Stars } from "@/components/ui";

export default function SiteHome() {
  const live = EVENTS.find((e) => e.date === today());
  const maxType = Math.max(...STATS.byType.map((t) => t.n));

  return (
    <main>
      {/* الواجهة */}
      <section className="relative overflow-hidden">
        <img src={img("c01")} alt="" className="absolute inset-0 w-full h-full object-cover opacity-70" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(14,17,19,.35) 0%, rgba(14,17,19,.75) 60%, var(--bg) 100%)" }} />
        <div className="relative max-w-[1120px] mx-auto px-4 pt-16 pb-12 sm:pt-28 sm:pb-20">
          {live && (
            <div className="inline-flex items-center gap-2 rounded-full bg-black/50 border hairline px-3 py-1.5 text-[14px] mb-5">
              <span className="dot" style={{ background: "var(--good)" }} />
              الحين في تغطية: <span className="font-semibold">{live.publicTitle}</span>
            </div>
          )}
          <h1 className="font-display text-[44px] sm:text-[64px] font-bold leading-[1.15] m-0">{TENANT.name}</h1>
          <p className="text-[18px] sm:text-[20px] text-[#d9dde0] mt-3 mb-8 max-w-[34ch]">
            {TENANT.role} — {TENANT.region}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/site/#book" className="btn btn-accent">
              احجز تغطيتك
            </Link>
            <Link href="/site/#works" className="btn btn-ghost">
              شاهد الأعمال
            </Link>
          </div>
        </div>
      </section>

      {/* أرقام */}
      <section className="max-w-[1120px] mx-auto px-4" aria-label="إنجازات">
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 m-0">
          {[
            { k: "تغطية منذ البداية", v: STATS.coverages },
            { k: "تغطية في 1448", v: STATS.thisYear },
            { k: "مدينة ومحافظة", v: STATS.cities },
            { k: "سنوات خبرة", v: STATS.years },
          ].map((s) => (
            <div key={s.k} className="card p-4">
              <dd className="m-0 text-[30px] font-semibold leading-tight">
                <Num>{s.v.toLocaleString("en-US")}</Num>
              </dd>
              <dt className="label mt-1">{s.k}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* الأعمال */}
      <section id="works" className="max-w-[1120px] mx-auto px-4 mt-14 scroll-mt-20">
        <div className="flex items-end justify-between gap-3 mb-4">
          <h2 className="text-[24px] font-semibold m-0">أحدث التغطيات</h2>
          <Link href="/site/works/" className="text-[15px] text-accent inline-flex items-center gap-1">
            كل الأعمال <ArrowLeft size={16} aria-hidden="true" />
          </Link>
        </div>
        <WorksGrid limit={6} />
      </section>

      {/* الحجز + الجدول */}
      <section className="max-w-[1120px] mx-auto px-4 mt-14 grid lg:grid-cols-[1.15fr_1fr] gap-6 items-start">
        <div id="book" className="card p-5 sm:p-6 scroll-mt-20">
          <h2 className="text-[24px] font-semibold m-0">احجز تغطيتك</h2>
          <p className="text-muted mt-1 mb-5">عبّ البيانات، وننتقل للواتساب برسالة فيها كل التفاصيل.</p>
          <BookingForm />
        </div>
        <div id="schedule" className="scroll-mt-20">
          <h2 className="text-[24px] font-semibold m-0 mb-4">جدول المناسبات</h2>
          <Schedule />
        </div>
      </section>

      {/* الإنجازات */}
      <section id="about" className="max-w-[1120px] mx-auto px-4 mt-14 grid md:grid-cols-2 gap-6 scroll-mt-20">
        <div>
          <h2 className="text-[24px] font-semibold m-0 mb-3">عن {TENANT.shortName}</h2>
          <p className="text-muted m-0 text-[17px] leading-8">{TENANT.bio}</p>
          <h3 className="label mt-6 mb-3">أكثر المدن</h3>
          <div className="flex flex-wrap gap-2">
            {STATS.topCities.map((c) => (
              <span key={c.label} className="tag !text-[14px]">
                {c.label} <Num>{c.n}</Num>
              </span>
            ))}
          </div>
        </div>
        <div className="card p-5">
          <h3 className="text-[17px] font-semibold m-0 mb-4">التغطيات حسب النوع</h3>
          <ul className="m-0 p-0 list-none space-y-4">
            {STATS.byType.map((t) => (
              <li key={t.label}>
                <div className="flex justify-between text-[15px] mb-1.5">
                  <span>{t.label}</span>
                  <Num className="text-muted">{t.n}</Num>
                </div>
                <div className="h-2 rounded-full bg-white/10">
                  <div className="h-2 rounded-full bg-accent" style={{ width: `${(t.n / maxType) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <p className="label mt-4 mb-0">الأرقام تتحدث تلقائيًا مع كل تغطية تنضاف.</p>
        </div>
      </section>

      {/* التقييمات */}
      <section className="max-w-[1120px] mx-auto px-4 mt-14">
        <h2 className="text-[24px] font-semibold m-0 mb-4">وش قالوا عنّا</h2>
        <div className="flex gap-3 scroll-x -mx-4 px-4 snap-x">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="card p-5 m-0 min-w-[270px] max-w-[320px] snap-start flex flex-col gap-3">
              <Stars n={r.stars} />
              <blockquote className="m-0 text-[16px] leading-7">{r.text}</blockquote>
              <figcaption className="label mt-auto">
                {r.name} · {r.event}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* الشركاء */}
      <section className="max-w-[1120px] mx-auto px-4 mt-14">
        <h2 className="text-[24px] font-semibold m-0 mb-4">الشركاء</h2>
        <ul className="m-0 p-0 list-none grid sm:grid-cols-2 gap-3">
          {PARTNERS.map((p) => (
            <li key={p.name} className="card p-4 flex items-center justify-between gap-3">
              <div>
                <div className="font-semibold">{p.name}</div>
                <div className="label">
                  {p.kind}
                  {p.code && (
                    <>
                      {" "}
                      · كود خصم <span className="num text-text">{p.code}</span>
                    </>
                  )}
                </div>
              </div>
              {p.code && <CopyButton text={p.code} label="انسخ الكود" />}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
