import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Lock, Play } from "lucide-react";
import { COVERAGES, coverageBySlug } from "@/lib/data";
import { greg, hijri, weekday } from "@/lib/date";
import { img } from "@/lib/util";
import { Gallery } from "@/components/Gallery";
import { ShareRow } from "@/components/site/ShareRow";
import { QR } from "@/components/QR";
import { YtThumb } from "@/components/YtThumb";
import { Num } from "@/components/ui";

export function generateStaticParams() {
  return COVERAGES.map((c) => ({ slug: c.slug }));
}

export default async function CoveragePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = coverageBySlug(slug);
  if (!c) notFound();

  if (c.visibility !== "عام") {
    return (
      <main className="max-w-[560px] mx-auto px-4 py-24 text-center">
        <Lock className="mx-auto text-muted mb-4" size={28} aria-hidden="true" />
        <h1 className="text-[24px] font-semibold m-0 mb-2">هذي التغطية خاصة</h1>
        <p className="text-muted m-0 mb-6">
          {c.publishAt ? `تنشر للعموم يوم ${hijri(c.publishAt)}.` : "متاحة لصاحب المناسبة فقط."}
        </p>
        <Link href="/site/" className="btn btn-ghost">
          رجوع للموقع
        </Link>
      </main>
    );
  }

  return (
    <main>
      <section className="relative overflow-hidden">
        {c.youtube ? (
          <div className="absolute inset-0 overflow-hidden opacity-35">
            <YtThumb id={c.youtube} className="w-full h-full object-cover" />
          </div>
        ) : (
          <img src={img(c.img)} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        )}
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(14,17,19,.2), var(--bg))" }} />
        <div className="relative max-w-[960px] mx-auto px-4 pt-8 pb-10 sm:pt-12">
          <Link href="/site/works/" className="flex w-fit items-center gap-1 text-[15px] text-muted mb-10">
            <ArrowRight size={16} aria-hidden="true" /> كل الأعمال
          </Link>
          <span className="tag">{c.type}</span>
          <h1 className="text-[34px] sm:text-[52px] font-black leading-[1.15] mt-3 mb-3">{c.title}</h1>
          <p className="text-[16px] text-[#d9dde0] m-0">
            {weekday(c.date)} {hijri(c.date)} · {greg(c.date)} · {c.city}
          </p>
        </div>
      </section>

      <div className="max-w-[960px] mx-auto px-4 grid gap-8">
        <figure className="m-0">
          <div className="relative aspect-video rounded-[20px] overflow-hidden card">
            {c.youtube ? (
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${c.youtube}?rel=0`}
                title={c.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <>
                <img src={img(c.img)} alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 grid place-items-center bg-black/30">
                  <span className="w-16 h-16 rounded-full bg-white/90 text-[#111] grid place-items-center">
                    <Play size={26} fill="currentColor" aria-hidden="true" />
                  </span>
                </div>
              </>
            )}
          </div>
          <figcaption className="label mt-2">{c.video} · يُعرض من يوتيوب بدون تكلفة استضافة</figcaption>
        </figure>

        <p className="text-[17px] leading-8 m-0 max-w-[60ch]">{c.summary}</p>

        <section>
          {c.real && (
            <p className="label m-0 mb-3">
              الصور هنا تجريبية. في الحقيقة تنسحب من مجلد قوقل درايف حق التغطية، وأصحاب الحفل يستلمونها من صفحتهم الخاصة.
            </p>
          )}
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[20px] font-semibold m-0">الصور</h2>
            <span className="label">
              <Num>{c.photos.length}</Num> صور مختارة
            </span>
          </div>
          <Gallery photos={c.photos} />
        </section>

        <section className="card p-5 grid sm:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <h2 className="text-[18px] font-semibold m-0 mb-1">شارك التغطية</h2>
            <p className="text-muted m-0 mb-4 text-[15px]">
              رابط مستقل لكل تغطية، يوصل للأهل والضيوف.
              {c.views > 0 && (
                <>
                  {" "}
                  شوهدت <Num>{c.views.toLocaleString("en-US")}</Num> مرة.
                </>
              )}
            </p>
            <ShareRow path={`/site/coverage/${c.slug}/`} title={c.title} />
          </div>
          <QR path={`/site/coverage/${c.slug}/`} size={120} label={`رمز QR لصفحة ${c.title}`} />
        </section>

        <section className="card p-6 text-center">
          <h2 className="text-[20px] font-semibold m-0 mb-2">تبي تغطية مثلها لمناسبتك؟</h2>
          <p className="text-muted m-0 mb-4">اطلب الحين ونتواصل معك على الواتساب.</p>
          <Link href="/site/#book" className="btn btn-accent">
            احجز تغطيتك
          </Link>
        </section>
      </div>
    </main>
  );
}
