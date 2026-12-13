"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Share } from "lucide-react";
import { toPng } from "html-to-image";
import QRCode from "qrcode";
import { COVERAGES, EVENTS, PACKAGES, type Ev } from "@/lib/data";
import { TENANT } from "@/lib/config";
import { daysFromToday, greg, hijri, hijriMonthName, hijriParts, today, weekday } from "@/lib/date";
import { BASE, img } from "@/lib/util";
import { Page, PageHead } from "@/components/dash/DashShell";

type T = "event" | "week" | "packages" | "done" | "card";
const TEMPLATES: { k: T; label: string; w: number; h: number; hint: string }[] = [
  { k: "event", label: "إعلان تغطية", w: 1080, h: 1920, hint: "ستوري سناب" },
  { k: "week", label: "جدول الأسبوع", w: 1080, h: 1920, hint: "ستوري سناب" },
  { k: "done", label: "تمت التغطية", w: 1080, h: 1920, hint: "ستوري سناب" },
  { k: "packages", label: "الباقات", w: 1080, h: 1350, hint: "للإرسال بالواتساب" },
  { k: "card", label: "البطاقة الإعلامية", w: 1080, h: 1080, hint: "بطاقة رقمية" },
];

let fontCSS: Promise<string> | null = null;
async function embedFonts() {
  if (!fontCSS) {
    fontCSS = (async () => {
      const href = (document.querySelector('link[href*="fonts.googleapis.com/css2"]') as HTMLLinkElement | null)?.href;
      if (!href) return "";
      let css = await (await fetch(href)).text();
      const urls = Array.from(new Set(css.match(/url\((https:[^)]+)\)/g)?.map((u) => u.slice(4, -1)) ?? []));
      await Promise.all(
        urls.map(async (u) => {
          const b = await (await fetch(u)).blob();
          const data = await new Promise<string>((r) => {
            const fr = new FileReader();
            fr.onload = () => r(fr.result as string);
            fr.readAsDataURL(b);
          });
          css = css.split(u).join(data);
        })
      );
      return css;
    })().catch(() => "");
  }
  return fontCSS;
}

export default function Studio() {
  const upcoming = EVENTS.filter((e) => e.date >= today()).sort((a, b) => a.date.localeCompare(b.date));
  const [t, setT] = useState<T>("event");
  const [evId, setEvId] = useState(upcoming[0]?.id ?? "");
  const [busy, setBusy] = useState(false);
  const [qr, setQr] = useState("");
  const node = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const e = q.get("event");
    if (e && EVENTS.some((x) => x.id === e)) setEvId(e);
    const tt = q.get("t");
    if (tt === "week") setT("week");
    QRCode.toDataURL(`${window.location.origin}${BASE}/site/`, { margin: 1, width: 360 }).then(setQr).catch(() => {});
  }, []);

  const tpl = TEMPLATES.find((x) => x.k === t)!;
  useEffect(() => {
    const fit = () => {
      const w = box.current?.clientWidth ?? 320;
      setScale(Math.min(w / tpl.w, 560 / tpl.h));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [tpl.w, tpl.h]);

  const ev = EVENTS.find((e) => e.id === evId) ?? upcoming[0];
  const doneCov = COVERAGES.find((c) => c.visibility === "عام")!;

  const render = async () => {
    if (!node.current) return null;
    setBusy(true);
    try {
      const fontEmbedCSS = await embedFonts();
      return await toPng(node.current, { width: tpl.w, height: tpl.h, pixelRatio: 1, cacheBust: true, fontEmbedCSS });
    } finally {
      setBusy(false);
    }
  };
  const download = async () => {
    const url = await render();
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = `${tpl.label}.png`;
    a.click();
  };
  const share = async () => {
    const url = await render();
    if (!url) return;
    const blob = await (await fetch(url)).blob();
    const file = new File([blob], `${tpl.label}.png`, { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file] }).catch(() => {});
    } else {
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      a.click();
    }
  };

  return (
    <Page>
      <PageHead title="التصاميم" sub="تصاميم جاهزة بهويتك من بيانات مناسباتك. اختر، وانشر في سناب أو أرسل." />

      <div className="flex gap-2 scroll-x mb-5" role="tablist">
        {TEMPLATES.map((x) => (
          <button key={x.k} role="tab" aria-selected={t === x.k} className="chip" data-on={t === x.k} onClick={() => setT(x.k)}>
            {x.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-[1fr_340px] gap-6 items-start">
        <div ref={box} className="flex justify-center">
          <div className="rounded-[14px] overflow-hidden shadow-2xl border hairline" style={{ width: tpl.w * scale, height: tpl.h * scale }}>
            <div style={{ transform: `scale(${scale})`, transformOrigin: "top right", width: tpl.w, height: tpl.h }}>
              <div ref={node} dir="rtl" style={{ width: tpl.w, height: tpl.h, fontFamily: "'IBM Plex Sans Arabic', sans-serif" }}>
                {t === "event" && ev && <EventStory ev={ev} />}
                {t === "week" && <WeekStory list={upcoming.filter((e) => daysFromToday(e.date) <= 7)} />}
                {t === "done" && <DoneStory title={doneCov.title} date={doneCov.date} city={doneCov.city} image={doneCov.img} />}
                {t === "packages" && <PackagesPost />}
                {t === "card" && <MediaCard qr={qr} />}
              </div>
            </div>
          </div>
        </div>

        <aside className="card p-5 grid gap-4">
          <div>
            <div className="label">{tpl.hint}</div>
            <div className="num text-muted text-[14px]">
              {tpl.w} × {tpl.h}
            </div>
          </div>
          {t === "event" && (
            <label className="grid gap-2">
              <span className="label">المناسبة</span>
              <select className="input" value={evId} onChange={(e) => setEvId(e.target.value)}>
                {upcoming.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.title} — {hijri(e.date, false)}
                  </option>
                ))}
              </select>
            </label>
          )}
          <p className="text-[15px] text-muted m-0">
            البيانات تجي من المناسبة نفسها، والألوان من هويتك. غيّر لونك من «إعدادات الموقع» وشوف التصميم يتغير.
          </p>
          <button className="btn btn-accent" onClick={share} disabled={busy}>
            <Share size={18} aria-hidden="true" /> {busy ? "يجهز…" : "شارك (سناب، واتساب…)"}
          </button>
          <button className="btn btn-ghost" onClick={download} disabled={busy}>
            <Download size={18} aria-hidden="true" /> تنزيل الصورة
          </button>
        </aside>
      </div>
    </Page>
  );
}

/* ———— القوالب بمقاس حقيقي ———— */

const ink = "#f4f1ea";
const soft = "rgba(244,241,234,.72)";

function Brand({ size = 1 }: { size?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 24 * size }}>
      <div
        style={{
          width: 112 * size,
          height: 112 * size,
          borderRadius: 999,
          background: "var(--accent)",
          color: "#16130c",
          display: "grid",
          placeItems: "center",
          fontFamily: "'Reem Kufi', sans-serif",
          fontWeight: 700,
          fontSize: 56 * size,
        }}
      >
        {TENANT.initial}
      </div>
      <div style={{ fontFamily: "'Reem Kufi', sans-serif", fontWeight: 700, fontSize: 56 * size, color: ink }}>{TENANT.name}</div>
    </div>
  );
}

function Bg({ image, children }: { image: string; children: React.ReactNode }) {
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", background: "#0e1113", overflow: "hidden" }}>
      <img src={img(image)} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.75 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,12,14,.55) 0%, rgba(10,12,14,.25) 40%, rgba(10,12,14,.92) 78%)" }} />
      <div style={{ position: "relative", height: "100%", padding: 96, display: "flex", flexDirection: "column", color: ink }}>{children}</div>
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span style={{ alignSelf: "flex-start", background: "var(--accent)", color: "#16130c", fontWeight: 700, fontSize: 44, padding: "14px 36px", borderRadius: 999 }}>
      {children}
    </span>
  );
}

function EventStory({ ev }: { ev: Ev }) {
  const n = daysFromToday(ev.date);
  const label = n === 0 ? "تغطيتنا الليلة" : n === 1 ? "تغطيتنا بكرة" : `تغطيتنا ${weekday(ev.date)}`;
  return (
    <Bg image={ev.img}>
      <Brand />
      <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 36 }}>
        <Pill>{label}</Pill>
        <div style={{ fontFamily: "'Reem Kufi', sans-serif", fontWeight: 700, fontSize: 124, lineHeight: 1.15 }}>{ev.title}</div>
        <div style={{ fontSize: 52, fontWeight: 600 }}>
          {weekday(ev.date)} {hijri(ev.date)}
        </div>
        <div style={{ fontSize: 44, color: soft }}>
          {greg(ev.date)} · {ev.city}
        </div>
      </div>
      <div style={{ marginTop: 96, paddingTop: 40, borderTop: "2px solid rgba(255,255,255,.18)", fontSize: 40, color: soft, display: "flex", justifyContent: "space-between" }}>
        <span>تابعونا مباشر على سناب</span>
        <span style={{ direction: "ltr", color: ink, fontWeight: 600 }}>@{TENANT.snapchat}</span>
      </div>
    </Bg>
  );
}

function WeekStory({ list }: { list: Ev[] }) {
  return (
    <div style={{ width: "100%", height: "100%", background: "linear-gradient(180deg,#1b2125,#0c0f11)", padding: 96, color: ink, display: "flex", flexDirection: "column" }}>
      <Brand />
      <div style={{ fontFamily: "'Reem Kufi', sans-serif", fontWeight: 700, fontSize: 112, marginTop: 120, lineHeight: 1.1 }}>جدول الأسبوع</div>
      <div style={{ fontSize: 44, color: soft, marginTop: 20 }}>
        {hijri(today(), false)} – {list.length ? hijri(list[list.length - 1].date) : ""}
      </div>
      <div style={{ marginTop: 80, display: "flex", flexDirection: "column", gap: 28 }}>
        {list.slice(0, 6).map((e) => (
          <div key={e.id} style={{ display: "flex", alignItems: "center", gap: 44, background: "rgba(255,255,255,.06)", borderRadius: 36, padding: "32px 44px" }}>
            <div style={{ width: 150, textAlign: "center" }}>
              <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1, color: "var(--accent)" }}>{hijriParts(e.date).d}</div>
              <div style={{ fontSize: 34, color: soft, marginTop: 8 }}>{hijriMonthName(e.date)}</div>
            </div>
            <div>
              <div style={{ fontSize: 52, fontWeight: 700 }}>{e.publicTitle}</div>
              <div style={{ fontSize: 38, color: soft }}>{weekday(e.date)}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: "auto", fontSize: 42, color: soft, display: "flex", justifyContent: "space-between" }}>
        <span>للحجز</span>
        <span style={{ direction: "ltr", color: ink, fontWeight: 600 }}>{TENANT.domain}</span>
      </div>
    </div>
  );
}

function DoneStory({ title, date, city, image }: { title: string; date: string; city: string; image: string }) {
  return (
    <Bg image={image}>
      <Brand />
      <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 36 }}>
        <Pill>تمت التغطية بحمد الله</Pill>
        <div style={{ fontFamily: "'Reem Kufi', sans-serif", fontWeight: 700, fontSize: 124, lineHeight: 1.15 }}>{title}</div>
        <div style={{ fontSize: 48, color: soft }}>
          {hijri(date)} · {city}
        </div>
      </div>
      <div style={{ marginTop: 96, background: "rgba(255,255,255,.1)", borderRadius: 36, padding: "40px 48px", fontSize: 44 }}>
        شاهد التغطية كاملة
        <div style={{ direction: "ltr", textAlign: "right", fontWeight: 700, fontSize: 52, marginTop: 8 }}>{TENANT.domain}</div>
      </div>
    </Bg>
  );
}

function PackagesPost() {
  return (
    <div style={{ width: "100%", height: "100%", background: "linear-gradient(180deg,#1b2125,#0c0f11)", padding: 88, color: ink, display: "flex", flexDirection: "column" }}>
      <Brand size={0.85} />
      <div style={{ fontFamily: "'Reem Kufi', sans-serif", fontWeight: 700, fontSize: 96, marginTop: 64 }}>باقات التغطية</div>
      <div style={{ marginTop: 44, display: "flex", flexDirection: "column", gap: 24 }}>
        {PACKAGES.map((p) => (
          <div key={p.id} style={{ background: "rgba(255,255,255,.06)", borderRadius: 32, padding: "30px 40px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontSize: 50, fontWeight: 700 }}>{p.name}</span>
              <span style={{ fontSize: 50, fontWeight: 700, color: "var(--accent)" }}>
                <span style={{ direction: "ltr", unicodeBidi: "isolate" }}>{p.price.toLocaleString("en-US")}</span>{" "}
                <span style={{ fontSize: 32 }}>ر.س</span>
              </span>
            </div>
            <div style={{ fontSize: 32, color: soft, marginTop: 8 }}>{p.items.join(" · ")}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: "auto", fontSize: 34, color: soft }}>خارج الطائف يضاف 500 ر.س للتنقل</div>
    </div>
  );
}

function MediaCard({ qr }: { qr: string }) {
  return (
    <div style={{ width: "100%", height: "100%", background: "linear-gradient(160deg,#20272c,#0c0f11)", padding: 96, color: ink, display: "flex", flexDirection: "column" }}>
      <Brand />
      <div style={{ fontSize: 52, marginTop: 56, color: soft, lineHeight: 1.5 }}>
        {TENANT.role}
        <br />
        {TENANT.region}
      </div>
      <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ fontSize: 42, lineHeight: 1.9 }}>
          <div>
            سناب <span style={{ direction: "ltr", unicodeBidi: "isolate", color: soft }}>@{TENANT.snapchat}</span>
          </div>
          <div>
            تيك توك <span style={{ direction: "ltr", unicodeBidi: "isolate", color: soft }}>@{TENANT.tiktok}</span>
          </div>
          <div style={{ direction: "ltr", textAlign: "right", fontWeight: 700, color: "var(--accent)" }}>{TENANT.domain}</div>
        </div>
        {qr && <img src={qr} alt="" style={{ width: 300, height: 300, borderRadius: 28, background: "#fff", padding: 18 }} />}
      </div>
    </div>
  );
}

