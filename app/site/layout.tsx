import Link from "next/link";
import { CalendarDays, Home, Images, MessageCircle, PenLine } from "lucide-react";
import { PLATFORM, TENANT } from "@/lib/config";
import { Monogram } from "@/components/ui";

const NAV = [
  { href: "/site/#works", label: "الأعمال" },
  { href: "/site/#schedule", label: "الجدول" },
  { href: "/site/#about", label: "الإنجازات" },
  { href: "/site/#contact", label: "تواصل" },
];

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh pb-[84px] md:pb-0">
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[rgba(14,17,19,.72)] border-b hairline">
        <div className="max-w-[1120px] mx-auto px-4 h-16 flex items-center gap-3">
          <Link href="/site/" className="flex items-center gap-2.5 min-w-0">
            <Monogram letter={TENANT.initial} size={36} />
            <span className="font-display text-[20px] font-semibold whitespace-nowrap">{TENANT.name}</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1 ms-6" aria-label="أقسام الموقع">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="px-3 py-2 rounded-lg text-[15px] text-muted hover:text-text">
                {n.label}
              </Link>
            ))}
          </nav>
          <Link href="/site/#book" className="btn btn-accent btn-sm ms-auto">
            احجز تغطيتك
          </Link>
        </div>
      </header>

      {children}

      <footer id="contact" className="border-t hairline mt-16">
        <div className="max-w-[1120px] mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <Monogram letter={TENANT.initial} size={36} />
              <span className="font-display text-[20px] font-semibold">{TENANT.name}</span>
            </div>
            <p className="text-muted m-0 text-[15px]">
              {TENANT.role} — {TENANT.region}.
            </p>
          </div>
          <div>
            <h2 className="label m-0 mb-3">تابعني</h2>
            <ul className="m-0 p-0 list-none space-y-2 text-[15px]">
              <li>
                سناب: <span className="num text-muted">@{TENANT.snapchat}</span>
              </li>
              <li>
                تيك توك: <span className="num text-muted">@{TENANT.tiktok}</span>
              </li>
              <li>
                إكس: <span className="num text-muted">@{TENANT.x}</span>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="label m-0 mb-3">للحجز</h2>
            <Link href="/site/#book" className="btn btn-accent w-full md:w-auto">
              اطلب تغطية لمناسبتك
            </Link>
            <p className="label mt-3 mb-0">
              <span className="num">{TENANT.domain}</span>
            </p>
          </div>
        </div>
        <div className="text-center label pb-6">
          بُني على منصة {PLATFORM.name} ·{" "}
          <Link href="/" className="underline underline-offset-4">
            رجوع للمعاينة
          </Link>
        </div>
      </footer>

      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t hairline bg-[rgba(14,17,19,.92)] backdrop-blur-md"
        aria-label="التنقل السريع"
      >
        <div className="grid grid-cols-5 h-[72px] px-1 pb-[env(safe-area-inset-bottom)]">
          {[
            { href: "/site/", label: "الرئيسية", Icon: Home },
            { href: "/site/#schedule", label: "الجدول", Icon: CalendarDays },
            { href: "/site/#book", label: "احجز", Icon: PenLine, main: true },
            { href: "/site/works/", label: "الأعمال", Icon: Images },
            { href: "/site/#contact", label: "تواصل", Icon: MessageCircle },
          ].map(({ href, label, Icon, main }) => (
            <Link key={label} href={href} className="flex flex-col items-center justify-center gap-1 text-[13px] text-muted">
              {main ? (
                <span className="grid place-items-center w-11 h-11 rounded-full bg-accent text-on-accent -mt-1">
                  <Icon size={20} aria-hidden="true" />
                </span>
              ) : (
                <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
              )}
              <span className={main ? "text-text font-medium" : ""}>{label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
