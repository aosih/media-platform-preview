import Link from "next/link";
import { TENANT } from "@/lib/config";
import { COVERAGES, EVENTS, PARTNERS, REVIEWS, STATS } from "@/lib/data";
import { today } from "@/lib/date";
import { asset } from "@/lib/util";
import { BookingForm } from "@/components/site/BookingForm";
import { Schedule } from "@/components/site/Schedule";
import { WorksGrid } from "@/components/site/WorksGrid";
import { HeroFilm } from "@/components/site/HeroFilm";
import { CopyButton } from "@/components/CopyButton";
import { Logo } from "@/components/Logo";
import { Num, Stars } from "@/components/ui";

const CATEGORIES = ["زواجات", "ملكات", "مناسبات عائلية", "تخرج", "تغطيات رسمية", "تصوير عقاري"];
const PROMISES = [
  { t: "نأكد لك التاريخ بسرعة", d: "أول ما يوصل طلبك نرد عليك بالواتساب." },
  { t: "باقة على مقاس مناسبتك", d: "حسب نوعها وعدد الساعات، ونتفق على السعر مباشرة." },
  { t: "صفحة خاصة لمناسبتكم", d: "تستلمون منها الفيلم والصور، وتشاركونها مع الأهل." },
];

export default function SiteHome() {
  const live = EVENTS.find((e) => e.date === today());
  const film = COVERAGES.find((c) => c.youtube)!;

  return (
    <main>
      {/* الواجهة: الشعار، الجملة، والفيلم في إطار سينمائي */}
      <section className="relative overflow-hidden">
        <img
          src={asset(TENANT.logo)}
          alt=""
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 -top-[4%] w-[150%] sm:w-[1200px] max-w-none opacity-[0.045] pointer-events-none select-none [mask-image:linear-gradient(to_bottom,black_35%,transparent_80%)]"
        />
        <div className="relative max-w-[1180px] mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-14 sm:pb-20">
          <div className="flex flex-col items-center text-center">
            {live && (
              <p className="rise inline-flex items-center gap-2 text-[14px] text-muted m-0 mb-6">
                <span className="dot" style={{ background: "var(--good)" }} />
                الحين في تغطية {live.type === "ملكة" ? "ملكة" : live.type} في {live.city}
              </p>
            )}
            <h1 className="m-0 rise">
              <span className="sr-only">{TENANT.title}</span>
              <Logo h={170} variant="color" className="w-[min(78vw,330px)] h-auto" />
            </h1>
            <p className="rise rise-2 swash font-black text-[clamp(34px,6.4vw,72px)] leading-[1.15] m-0 mt-8 tracking-[-0.01em]">
              {TENANT.tagline}
            </p>
            <p className="rise rise-3 text-[17px] sm:text-[19px] font-light text-muted mt-4 mb-8 max-w-[38ch] leading-[1.75]">
              {TENANT.role}
            </p>
            <div className="rise rise-3 flex flex-wrap justify-center gap-3 mb-12 sm:mb-14">
              <Link href="/site/#book" className="btn btn-accent !min-h-12 !px-7 !text-[16px]">
                احجز تاريخ مناسبتك
              </Link>
              <Link href="/site/#works" className="btn btn-ghost !min-h-12 !px-6 !text-[16px]">
                شاهد الأعمال
              </Link>
            </div>
          </div>
          {film?.youtube && <HeroFilm id={film.youtube} title={film.title} />}
        </div>
      </section>

      {/* الأعمال */}
      <section id="works" className="max-w-[1180px] mx-auto px-4 sm:px-6 scroll-mt-20">
        <div className="flex items-end justify-between gap-3 mb-2">
          <h2 className="text-[28px] sm:text-[34px] font-bold m-0">الأعمال</h2>
          <Link href="/site/works/" className="text-[15px] text-accent underline-offset-4 hover:underline">
            كل الأعمال
          </Link>
        </div>
        <WorksGrid limit={7} featured exclude={film?.slug} />
      </section>

      {/* الحجز */}
      <section id="book" className="mt-20 sm:mt-28 scroll-mt-16 border-y hairline bg-[rgba(10,24,30,.28)]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-14 sm:py-20 grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-10 lg:gap-16">
          <div>
            <h2 className="text-[34px] sm:text-[44px] font-black leading-[1.15] m-0 swash">احجز تاريخ مناسبتك</h2>
            <p className="text-muted text-[17px] mt-4 mb-8 max-w-[40ch]">عبّ البيانات وتنتقل للواتساب برسالة جاهزة فيها كل التفاصيل.</p>
            <ul className="m-0 p-0 list-none grid gap-6">
              {PROMISES.map((p) => (
                <li key={p.t} className="border-s-2 border-[var(--accent)] ps-4">
                  <div className="font-bold text-[18px]">{p.t}</div>
                  <div className="text-muted text-[15px] mt-0.5">{p.d}</div>
                </li>
              ))}
            </ul>
            <p className="text-[15px] text-muted mt-10 mb-0">
              أو كلّمه مباشرة على واتساب <span className="num text-text font-medium">{TENANT.phone}</span>
            </p>
          </div>
          <div className="rounded-[16px] bg-[var(--surface)] border hairline p-5 sm:p-7">
            <BookingForm />
          </div>
        </div>
      </section>

      {/* الجدول */}
      <section id="schedule" className="max-w-[1180px] mx-auto px-4 sm:px-6 mt-20 sm:mt-28 scroll-mt-20">
        <h2 className="text-[28px] sm:text-[34px] font-bold m-0 mb-2">جدول المناسبات</h2>
        <p className="text-muted m-0 mb-6">نعرض نوع المناسبة والمدينة فقط، والتفاصيل تبقى خاصة لأصحابها.</p>
        <Schedule />
      </section>

      {/* عن المصور */}
      <section id="about" className="max-w-[1180px] mx-auto px-4 sm:px-6 mt-20 sm:mt-28 scroll-mt-20 grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-10 md:gap-16 items-center">
        <figure className="m-0 relative">
          <div className="absolute inset-0 translate-x-[-14px] translate-y-[14px] rounded-[10px] border border-[var(--accent)]/60" aria-hidden="true" />
          <img src={asset(TENANT.photo)} alt={TENANT.title} className="relative w-full aspect-[4/5] object-cover object-top rounded-[10px]" />
        </figure>
        <div>
          <h2 className="text-[34px] sm:text-[44px] font-black leading-[1.15] m-0">{TENANT.title}</h2>
          <p className="text-[18px] text-muted leading-[1.8] mt-4 mb-8 max-w-[46ch]">{TENANT.bio}</p>
          <ul className="m-0 p-0 list-none flex flex-wrap gap-x-6 gap-y-3 mb-10">
            {CATEGORIES.map((c) => (
              <li key={c} className="text-[17px] font-medium flex items-center gap-2">
                <span className="w-1.5 h-1.5 rotate-45 bg-accent" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 m-0 border-t hairline pt-6">
            {[
              { k: "تغطية", v: STATS.coverages },
              { k: "هذا العام", v: STATS.thisYear },
              { k: "مدينة", v: STATS.cities },
              { k: "سنوات", v: STATS.years },
            ].map((s) => (
              <div key={s.k}>
                <dd className="m-0 text-[36px] font-light leading-none text-accent">
                  <Num>{s.v.toLocaleString("en-US")}</Num>
                </dd>
                <dt className="text-[14px] text-muted mt-2">{s.k}</dt>
              </div>
            ))}
          </dl>
          <p className="label mt-4 mb-0">أرقام تجريبية، وفي النسخة الفعلية تتحدث مع كل تغطية.</p>
        </div>
      </section>

      {/* التقييمات */}
      <section className="max-w-[1180px] mx-auto px-4 sm:px-6 mt-20 sm:mt-28">
        <h2 className="text-[28px] sm:text-[34px] font-bold m-0 mb-6">وش قالوا</h2>
        <div className="flex gap-4 scroll-x -mx-4 px-4 sm:-mx-6 sm:px-6 snap-x">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="m-0 min-w-[280px] max-w-[360px] snap-start flex flex-col gap-4 border-t-2 border-[var(--accent)] pt-5">
              <blockquote className="m-0 text-[20px] leading-[1.6] font-medium">«{r.text}»</blockquote>
              <figcaption className="mt-auto flex items-center justify-between gap-3">
                <span className="text-muted text-[15px]">
                  {r.name}، {r.event}
                </span>
                <Stars n={r.stars} />
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="label mt-3 mb-0">تقييمات تجريبية.</p>
      </section>

      {/* الشركاء */}
      <section className="max-w-[1180px] mx-auto px-4 sm:px-6 mt-20 sm:mt-24">
        <h2 className="text-[22px] font-bold m-0 mb-4">الشركاء</h2>
        <ul className="m-0 p-0 list-none grid sm:grid-cols-2 lg:grid-cols-4 border-t hairline">
          {PARTNERS.map((p) => (
            <li key={p.name} className="py-4 sm:pe-6 border-b hairline flex items-center justify-between gap-3">
              <div>
                <div className="font-bold">{p.name}</div>
                <div className="text-[14px] text-muted">
                  {p.kind}
                  {p.code && (
                    <>
                      ، كود <span className="num text-text">{p.code}</span>
                    </>
                  )}
                </div>
              </div>
              {p.code && <CopyButton text={p.code} label="نسخ" />}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
