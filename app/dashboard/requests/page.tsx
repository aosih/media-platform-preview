"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, MessageCircle, Plus } from "lucide-react";
import { EVENT_TYPES, PACKAGES, REQUESTS, type BookingRequest, type EventType, type ReqStatus } from "@/lib/data";
import { TENANT } from "@/lib/config";
import { greg, hijri, today, weekday } from "@/lib/date";
import { clashes } from "@/lib/insights";
import { useReqStatus, useSiteRequests } from "@/lib/store";
import { waLink } from "@/lib/util";
import { Page, PageHead } from "@/components/dash/DashShell";
import { Sheet } from "@/components/Sheet";
import { SAR } from "@/components/ui";

const TABS: ReqStatus[] = ["جديد", "تواصلت", "مؤكد", "اعتذرت"];

export default function Requests() {
  const [local, setLocal] = useSiteRequests();
  const [st, setSt] = useReqStatus();
  const [tab, setTab] = useState<ReqStatus>("جديد");
  const [confirming, setConfirming] = useState<BookingRequest | null>(null);
  const [adding, setAdding] = useState(false);
  const [flash, setFlash] = useState("");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("add")) setAdding(true);
  }, []);

  const all = useMemo(() => [...local, ...REQUESTS].map((r) => ({ ...r, status: st[r.id] ?? r.status })), [local, st]);
  const list = all.filter((r) => r.status === tab);
  const count = (s: ReqStatus) => all.filter((r) => r.status === s).length;

  const setStatus = (id: string, s: ReqStatus) => setSt((p) => ({ ...p, [id]: s }));

  return (
    <Page>
      <PageHead
        title="طلبات الحجز"
        sub="كل طلب من الموقع ينحفظ هنا قبل ما يوصل الواتساب، حتى لو العميل ما أرسل."
        action={
          <button className="btn btn-white" onClick={() => setAdding(true)}>
            <Plus size={18} aria-hidden="true" /> إضافة يدوية
          </button>
        }
      />

      <div className="flex gap-2 scroll-x mb-4" role="tablist">
        {TABS.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} className="chip" data-on={tab === t} onClick={() => setTab(t)}>
            {t} <span className="num">{count(t)}</span>
          </button>
        ))}
      </div>

      {flash && (
        <p className="card-2 p-3 flex items-center gap-2 text-[15px] mb-4 fade-in">
          <CheckCircle2 size={18} className="text-good" aria-hidden="true" /> {flash}
        </p>
      )}

      {list.length === 0 ? (
        <p className="card p-8 text-center text-muted m-0">ما فيه طلبات هنا.</p>
      ) : (
        <ul className="m-0 p-0 list-none grid md:grid-cols-2 gap-3">
          {list.map((r) => {
            const clash = clashes(r.date)[0];
            const reply = `هلا ${r.name}، معك ${TENANT.shortName}. وصلني طلبك لتغطية ${r.type} يوم ${weekday(r.date)} ${hijri(r.date)}. متى يناسبك نتكلم عن التفاصيل؟`;
            return (
              <li key={r.id} className={`card p-4 flex flex-col gap-3 ${r.local ? "ring-1 ring-[var(--accent)]" : ""}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-[17px]">
                      {r.name} · {r.type}
                    </div>
                    <div className="text-[14px] text-muted">
                      {weekday(r.date)} {hijri(r.date)} · {greg(r.date)}
                    </div>
                  </div>
                  <span className="tag">{r.local ? "من موقعك · الحين" : `${r.source} · ${r.createdAt}`}</span>
                </div>
                <div className="text-[15px]">
                  {[r.city, r.venue].filter(Boolean).join(" — ")}
                  {r.notes && <div className="text-muted text-[14px] mt-1">«{r.notes}»</div>}
                </div>
                {clash && r.status !== "اعتذرت" && (
                  <div className="flex items-start gap-2 text-[14px] rounded-[10px] p-3" style={{ background: "color-mix(in srgb, var(--bad) 12%, transparent)" }}>
                    <AlertTriangle size={16} className="text-bad flex-none mt-0.5" aria-hidden="true" />
                    <span>
                      نفس اليوم عندك <b>{clash.title}</b> في {clash.city}.
                    </span>
                  </div>
                )}
                <div className="flex flex-wrap gap-2 mt-auto">
                  <a
                    href={waLink(reply, "")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm"
                    style={{ background: "#25D366", color: "#062b16" }}
                    onClick={() => r.status === "جديد" && setStatus(r.id, "تواصلت")}
                  >
                    <MessageCircle size={16} aria-hidden="true" /> رد بالواتساب
                  </a>
                  {r.status !== "مؤكد" && (
                    <button className="btn btn-white btn-sm" onClick={() => setConfirming(r)}>
                      أكّد الحجز
                    </button>
                  )}
                  {r.status !== "اعتذرت" && r.status !== "مؤكد" && (
                    <button className="btn btn-ghost btn-sm" onClick={() => setStatus(r.id, "اعتذرت")}>
                      اعتذر
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <ConfirmSheet
        req={confirming}
        onClose={() => setConfirming(null)}
        onDone={(r) => {
          setStatus(r.id, "مؤكد");
          setConfirming(null);
          setTab("مؤكد");
          setFlash(`انضاف ${r.type} ${r.name} للجدول والتقويم، وانرسل للعميل رابط صفحته الخاصة.`);
        }}
      />

      <AddSheet
        open={adding}
        onClose={() => setAdding(false)}
        onAdd={(r) => {
          setLocal((p) => [r, ...p]);
          setAdding(false);
          setTab("جديد");
          setFlash("انضاف الطلب. أكّده لما تتفقون.");
        }}
      />
    </Page>
  );
}

function ConfirmSheet({ req, onClose, onDone }: { req: BookingRequest | null; onClose: () => void; onDone: (r: BookingRequest) => void }) {
  const [pkg, setPkg] = useState(PACKAGES[2].id);
  const p = PACKAGES.find((x) => x.id === pkg)!;
  const outOfTown = req && req.city !== "الطائف";
  const [price, setPrice] = useState<number>(p.price);
  const [deposit, setDeposit] = useState<number>(1500);

  useEffect(() => {
    setPrice(p.price + (outOfTown ? 500 : 0));
  }, [pkg, outOfTown, p.price]);

  return (
    <Sheet open={!!req} onClose={onClose} title={req ? `تأكيد حجز ${req.name}` : ""}>
      {req && (
        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            onDone(req);
          }}
        >
          <fieldset className="m-0 p-0 border-0">
            <legend className="label mb-2">الباقة (داخلية — ما تظهر في الموقع)</legend>
            <div className="grid gap-2">
              {PACKAGES.map((x) => (
                <label key={x.id} className={`card-2 p-3 flex items-center gap-3 cursor-pointer ${pkg === x.id ? "ring-1 ring-[var(--accent)]" : ""}`}>
                  <input type="radio" name="pkg" checked={pkg === x.id} onChange={() => setPkg(x.id)} className="accent-[var(--accent)] w-4 h-4" />
                  <span className="flex-1">{x.name}</span>
                  <SAR n={x.price} className="text-muted text-[14px]" />
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid grid-cols-2 gap-3">
            <label className="grid gap-2">
              <span className="label">السعر المتفق عليه</span>
              <input className="input num text-start" dir="ltr" inputMode="numeric" value={price} onChange={(e) => setPrice(Number(e.target.value) || 0)} />
            </label>
            <label className="grid gap-2">
              <span className="label">العربون المستلم</span>
              <input className="input num text-start" dir="ltr" inputMode="numeric" value={deposit} onChange={(e) => setDeposit(Number(e.target.value) || 0)} />
            </label>
          </div>
          {outOfTown && <p className="label m-0">انضاف 500 ر.س رسوم تنقل لأن المناسبة خارج الطائف.</p>}
          <p className="m-0 text-[15px]">
            المتبقي: <SAR n={Math.max(0, price - deposit)} className="font-semibold" />
          </p>
          <button className="btn btn-accent" type="submit">
            أكّد وأضف للجدول
          </button>
        </form>
      )}
    </Sheet>
  );
}

function AddSheet({ open, onClose, onAdd }: { open: boolean; onClose: () => void; onAdd: (r: BookingRequest) => void }) {
  const [f, setF] = useState({ name: "", type: "زواج" as EventType, date: today(), city: "الطائف", venue: "" });
  return (
    <Sheet open={open} onClose={onClose} title="إضافة مناسبة يدويًا">
      <form
        className="grid gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!f.name.trim()) return;
          onAdd({ id: `L${Date.now()}`, ...f, phone: "", notes: "", source: "إضافة يدوية", createdAt: "الحين", status: "جديد", local: true });
        }}
      >
        <label className="grid gap-2">
          <span className="label">اسم العميل</span>
          <input className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required />
        </label>
        <label className="grid gap-2">
          <span className="label">النوع</span>
          <select className="input" value={f.type} onChange={(e) => setF({ ...f, type: e.target.value as EventType })}>
            {EVENT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="grid gap-2">
            <span className="label">التاريخ</span>
            <input className="input" type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} />
          </label>
          <label className="grid gap-2">
            <span className="label">المدينة</span>
            <input className="input" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} />
          </label>
        </div>
        {f.date && <p className="label m-0">يوافق {weekday(f.date)} {hijri(f.date)}</p>}
        <button className="btn btn-accent" type="submit">
          أضف
        </button>
      </form>
    </Sheet>
  );
}
