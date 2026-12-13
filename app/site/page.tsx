import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { TENANT } from "@/lib/config";
import { EVENTS, PARTNERS, REVIEWS, STATS } from "@/lib/data";
import { today } from "@/lib/date";
import { asset } from "@/lib/util";
import { BookingForm } from "@/components/site/BookingForm";
import { Schedule } from "@/components/site/Schedule";
import { WorksGrid } from "@/components/site/WorksGrid";
import { CopyButton } from "@/components/CopyButton";
import { Logo } from "@/components/Logo";
import { Num, Stars } from "@/components/ui";

const CATEGORIES = ["زواجات", "ملكات", "مناسبات عائلية", "تخرج", "تغطيات رسمية", "تصوير عقاري"];

export default function SiteHome() {
  const live = EVENTS.find((e) => e.date === today());
  const maxType = Math.max(...STATS.byType.map((t) => t.n));

  return (
    <main>
      {/* الواجهة */}
      <section className="relative overflow-hidden">
        <img
          src={asset(TENANT.logo)}
          alt=""
          aria-hidden="true"
          className="absolute -end-[18%] top-[6%] w-[110%] max-w-[1100px] opacity-[0.05] pointer-events-none select-none"
        />
        <div className="relative max-w-[1120px] mx-auto px-4 pt-12 pb-12 sm:pt-20 sm:pb-20 flex flex-col items-center text-center">
          {live && (
            <div className="inline-flex items-center gap-2 rounded-full bg-black/25 border hairline px-3 py-1.5 text-[14px] mb-6">
              <span className="dot" style={{ background: "var(--good)" }} />
              الحين في تغطية: <span className="font-semibold">{live.publicTitle}</span>
            </div>
          )}
          <h1 className="m-0">
            <span className="sr-only">{TENANT.title}</span>
            <Logo h={190} variant="color" className="max-w-[82vw] h-auto" />
          </h1>
          <div className="flex items-center gap-4 mt-8 mb-3" aria-hidden="true">
            <span className="h-px w-12 bg-accent/70" />
            <span className="h-1.5 w-1.5 rotate-45 bg-accent" />
            <span className="h-px w-12 bg-accent/70" />
          </div>
          <p className="font-display text-[28px] sm:text-[36px] font-semibold m-0 leading-snug">{TENANT.tagline}</p>
          <p className="text-[17px] sm:text-[18px] text-muted mt-3 mb-8 max-w-[44ch]">{TENANT.role}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/site/#book" className="btn btn-accent">
              احجز موعدك
            </Link>
            <Link href="/site/#works" className="btn btn-ghost">
              شاهد الأعمال
            </Link>
          </div>
        </div>
      </section>

      {/* الأعمال */}
      <section id="works" className="max-w-[1120px] mx-auto px-4 mt-4 scroll-mt-20">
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
          <h2 className="text-[24px] font-semibold m-0">احجز تاريخ مناسبتك</h2>
          <p className="text-muted mt-1 mb-4">عبّ البيانات وتنتقل للواتساب برسالة جاهزة فيها التفاصيل.</p>
          <ul className="m-0 p-0 list-none grid gap-2 mb-5 text-[15px]">
            {["نأكد لك التاريخ بأسرع وقت", "الباقة حسب نوع المناسبة وعدد الساعات", "صفحة خاصة لكل مناسبة تستلمون منها التغطية"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-accent flex-none" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
          <BookingForm />
        </div>
        <div id="schedule" className="scroll-mt-20">
          <h2 className="text-[24px] font-semibold m-0 mb-4">جدول المناسبات</h2>
          <Schedule />
        </div>
      </section>

      {/* عن المصور */}
      <section id="about" className="max-w-[1120px] mx-auto px-4 mt-14 grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-6 items-start scroll-mt-20">
        <figure className="m-0 relative rounded-[20px] overflow-hidden card aspect-[4/5]">
          <img src={asset(TENANT.photo)} alt={TENANT.title} className="absolute inset-0 w-full h-full object-cover object-top" />
        </figure>
        <div className="grid gap-5">
          <div>
            <h2 className="text-[24px] font-semibold m-0 mb-3">عن المصور</h2>
            <p className="text-muted m-0 text-[17px] leading-8">{TENANT.bio}</p>
          </div>
          <div>
            <h3 className="label m-0 mb-3">نغطي</h3>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <span key={c} className="tag !text-[14px] !text-text">
                  {c}
                </span>
              ))}
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-3 m-0">
            {[
              { k: "تغطية منذ البداية", v: STATS.coverages },
              { k: "تغطية في 1448", v: STATS.thisYear },
              { k: "مدينة ومحافظة", v: STATS.cities },
              { k: "سنوات خبرة", v: STATS.years },
            ].map((s) => (
              <div key={s.k} className="card p-4">
                <dd className="m-0 text-[28px] font-semibold leading-tight">
                  <Num>{s.v.toLocaleString("en-US")}</Num>
                </dd>
                <dt className="label mt-1">{s.k}</dt>
              </div>
            ))}
          </dl>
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
            <p className="label mt-4 mb-0">أرقام تجريبية. في النسخة الفعلية تتحدث تلقائيًا مع كل تغطية.</p>
          </div>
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
        <p className="label mt-2 mb-0">تقييمات تجريبية.</p>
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
