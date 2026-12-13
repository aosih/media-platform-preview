import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Play } from "lucide-react";
import { coverageBySlug, eventById } from "@/lib/data";
import { PLATFORM, TENANT } from "@/lib/config";
import { greg, hijri, weekday } from "@/lib/date";
import { img } from "@/lib/util";
import { Gallery } from "@/components/Gallery";
import { CopyButton } from "@/components/CopyButton";
import { Monogram } from "@/components/ui";

const GUESTS: Record<string, { eventId: string; coverage?: string }> = {
  sultan: { eventId: "e04", coverage: "sultan-wedding" },
  turki: { eventId: "e10", coverage: "turki-wedding" },
  faisal: { eventId: "e21" },
};

export function generateStaticParams() {
  return Object.keys(GUESTS).map((code) => ({ code }));
}

export default async function GuestPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const g = GUESTS[code];
  const ev = g && eventById(g.eventId);
  if (!g || !ev) notFound();
  const cov = g.coverage ? coverageBySlug(g.coverage) : undefined;
  const ready = cov && ev.stage === 4;

  return (
    <main className="max-w-[640px] mx-auto px-4 pb-16">
      <header className="flex items-center gap-3 py-5">
        <Monogram letter={TENANT.initial} size={40} />
        <div>
          <div className="font-display text-[18px] font-semibold">{TENANT.name}</div>
          <div className="label">تغطية الحفل</div>
        </div>
      </header>

      <section className="relative rounded-[20px] overflow-hidden mb-4">
        <img src={img(ev.img)} alt="" className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-black/10" />
        <div className="relative p-5 pt-28">
          <p className="m-0 text-[15px] text-[#d9dde0]">أهلًا بكم في</p>
          <h1 className="font-display text-[30px] font-bold m-0 leading-tight">{ev.title}</h1>
          <p className="m-0 mt-1 text-[#d9dde0]">
            {weekday(ev.date)} {hijri(ev.date)} · {greg(ev.date)}
          </p>
        </div>
      </section>

      {ready && cov ? (
        <>
          <div className="relative aspect-video rounded-[20px] overflow-hidden card mb-4">
            <img src={img(cov.img)} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 grid place-items-center bg-black/30">
              <span className="w-14 h-14 rounded-full bg-white/90 text-[#111] grid place-items-center">
                <Play size={22} fill="currentColor" aria-hidden="true" />
              </span>
            </div>
            <span className="absolute bottom-3 start-3 tag !bg-black/60 !text-white">{cov.video}</span>
          </div>
          <section className="card p-5 mb-4">
            <h2 className="text-[18px] font-semibold m-0 mb-1">صور الحفل</h2>
            <p className="label mt-0 mb-4">الصور اللي وافق أصحاب المناسبة على مشاركتها.</p>
            <Gallery photos={cov.photos.slice(0, 6)} />
          </section>
        </>
      ) : (
        <section className="card p-5 mb-4 flex gap-4 items-start">
          <Clock size={22} className="text-accent flex-none mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="text-[18px] font-semibold m-0 mb-1">التغطية تنزل هنا</h2>
            <p className="text-muted m-0 text-[15px]">
              احفظ الصفحة. أول ما تجهز الصور والفيديو تلقاها هنا، وتقدر تتابع الحفل مباشر على سناب.
            </p>
            <a
              href={`https://www.snapchat.com/add/${TENANT.snapchat}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm mt-4"
              style={{ background: "#FFFC00", color: "#111" }}
            >
              تابع على سناب <span className="num">@{TENANT.snapchat}</span>
            </a>
          </div>
        </section>
      )}

      <section className="card p-6 text-center">
        <h2 className="text-[20px] font-semibold m-0 mb-2">عندك مناسبة قريبة؟</h2>
        <p className="text-muted m-0 mb-4">ضيوف هالحفل لهم خصم 10٪ على التغطية.</p>
        <div className="inline-flex items-center gap-2 card-2 px-4 py-2 mb-4">
          <span className="num font-semibold tracking-wider">GUEST10</span>
          <CopyButton text="GUEST10" label="انسخ" />
        </div>
        <div>
          <Link href="/site/#book" className="btn btn-accent">
            احجز تغطيتك
          </Link>
        </div>
      </section>

      <p className="text-center label mt-8">
        {TENANT.domain} · بُني على {PLATFORM.name}
      </p>
    </main>
  );
}
