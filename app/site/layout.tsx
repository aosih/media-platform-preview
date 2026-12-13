import Link from "next/link";
import { CalendarDays, Home, Images, MessageCircle, PenLine } from "lucide-react";
import { PLATFORM, TENANT } from "@/lib/config";
import { Logo } from "@/components/Logo";

const NAV = [
  { href: "/site/#works", label: "الأعمال" },
  { href: "/site/#schedule", label: "الجدول" },
  { href: "/site/#about", label: "عن المصور" },
  { href: "/site/#contact", label: "تواصل" },
];

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="brand brand-page min-h-dvh pb-[84px] md:pb-0">
      <div className="brand-bg" aria-hidden="true" />
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[rgba(30,56,69,.82)] border-b hairline">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 h-16 flex items-center gap-3">
          <Link href="/site/" className="flex items-center" aria-label={TENANT.title}>
            <Logo h={44} />
          </Link>
          <nav className="hidden md:flex items-center gap-1 ms-6" aria-label="أقسام الموقع">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="px-3 py-2 rounded-lg text-[15px] text-muted hover:text-text">
                {n.label}
              </Link>
            ))}
          </nav>
          <Link href="/site/#book" className="btn btn-accent btn-sm ms-auto">
            احجز موعدك
          </Link>
        </div>
      </header>

      {children}

      <footer id="contact" className="mt-24 border-t hairline">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-[1.2fr_1fr_1fr] items-start">
          <div>
            <Logo h={120} variant="color" />
            <p className="swash font-black text-[24px] mt-5 mb-0">{TENANT.tagline}</p>
          </div>
          <div>
            <h2 className="text-[15px] font-medium text-muted m-0 mb-3">تواصل</h2>
            <a href={`https://wa.me/${TENANT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="block text-[22px] font-bold num hover:text-accent">
              {TENANT.phone}
            </a>
            <p className="text-muted text-[15px] mt-1 mb-0">واتساب واتصال</p>
            {TENANT.snapchat && <p className="text-[15px] mt-3 mb-0">سناب <span className="num">@{TENANT.snapchat}</span></p>}
            {TENANT.tiktok && <p className="text-[15px] mt-1 mb-0">تيك توك <span className="num">@{TENANT.tiktok}</span></p>}
            <p className="text-[15px] mt-3 mb-0 text-muted">يوتيوب: {TENANT.name}</p>
          </div>
          <div>
            <h2 className="text-[15px] font-medium text-muted m-0 mb-3">الحجز</h2>
            <Link href="/site/#book" className="btn btn-accent">
              احجز تاريخ مناسبتك
            </Link>
          </div>
        </div>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-5 border-t hairline flex flex-wrap justify-between gap-2 text-[14px] text-muted">
          <span className="num">{TENANT.domain}</span>
          <span>
            بُني على منصة {PLATFORM.name}،{" "}
            <Link href="/" className="underline underline-offset-4 hover:text-text">
              رجوع للمعاينة
            </Link>
          </span>
        </div>
      </footer>

      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t hairline bg-[rgba(30,56,69,.96)] backdrop-blur-md"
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
