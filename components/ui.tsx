import { hijri, greg, money } from "@/lib/date";
import type { Stage } from "@/lib/data";
import { STAGES } from "@/lib/data";

export function Num({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`num ${className}`}>{children}</span>;
}

/** مبلغ: الرقم معزول باتجاه LTR والعملة خارجه */
export function SAR({ n, className = "", unitClass = "" }: { n: number; className?: string; unitClass?: string }) {
  return (
    <span className={className}>
      <span className="num">{money(n)}</span> <span className={unitClass || "text-[0.75em] text-muted font-medium"}>ر.س</span>
    </span>
  );
}

export function DualDate({ date, className = "" }: { date: string; className?: string }) {
  return (
    <span className={className}>
      {hijri(date)} <span className="text-muted">· {greg(date)}</span>
    </span>
  );
}

export const stageInfo = (s: Stage, date?: string, today?: string) => {
  if (s === 0) return { label: "طلب", color: "var(--muted)" };
  if (s === 1) return { label: "مؤكد", color: "var(--accent)" };
  if (s === 2) return date && today && date === today ? { label: "الليلة", color: "var(--good)" } : { label: "يوم المناسبة", color: "var(--good)" };
  if (s === 3) return { label: "بانتظار التسليم", color: "var(--warn)" };
  return { label: "مكتملة", color: "var(--faint)" };
};

export function StatusPill({ label, color }: { label: string; color: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap">
      <span className="dot" style={{ background: color }} />
      {label}
    </span>
  );
}

export function StageTrack({ stage, compact = false }: { stage: Stage; compact?: boolean }) {
  return (
    <ol className="flex items-start gap-1 w-full" aria-label="مراحل العمل">
      {STAGES.map((s, i) => {
        const done = i < stage || stage === 4;
        const cur = i === stage && stage !== 4;
        return (
          <li key={s} className="flex-1 min-w-0">
            <div
              className="h-1.5 rounded-full"
              style={{ background: done ? "var(--accent)" : cur ? "color-mix(in srgb, var(--accent) 45%, transparent)" : "rgba(255,255,255,.1)" }}
            />
            {!compact && (
              <div className={`mt-2 text-[13px] leading-tight ${cur ? "text-text font-semibold" : done ? "text-muted" : "text-faint"}`}>{s}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function SectionTitle({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 mb-3">
      <h2 className="text-[18px] font-semibold m-0">{title}</h2>
      {action}
    </div>
  );
}

export function Monogram({ letter, size = 44 }: { letter: string; size?: number }) {
  return (
    <span
      className="inline-grid place-items-center rounded-full font-display font-bold flex-none"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.48,
        background: "var(--accent)",
        color: "var(--on-accent)",
      }}
      aria-hidden="true"
    >
      {letter}
    </span>
  );
}

export function Stars({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${n} من 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"
            fill={i < n ? "var(--accent)" : "rgba(255,255,255,.15)"}
          />
        </svg>
      ))}
    </span>
  );
}
