import Link from "next/link";
import { ArrowLeft, Globe, LayoutDashboard, QrCode, UserRound } from "lucide-react";
import { PLATFORM, TENANT } from "@/lib/config";
import { Logo } from "@/components/Logo";

const SURFACES = [
  {
    href: "/site/",
    icon: Globe,
    title: "موقع الإعلامي",
    text: "اللي يشوفه العميل: الأعمال، جدول المناسبات، والحجز عبر واتساب.",
    tag: "الحجز يفتح واتسابه مباشرة",
  },
  {
    href: "/dashboard/",
    icon: LayoutDashboard,
    title: "لوحة التحكم",
    text: "الطلبات، المناسبات، التقويم الهجري، المالية، الفريق، والتصاميم.",
    tag: "للإعلامي وفريقه",
  },
  {
    href: "/client/turki/",
    icon: UserRound,
    title: "بوابة العميل",
    text: "صاحب المناسبة يتابع مراحل العمل ويستلم تغطيته ويختار صوره.",
    tag: "الرمز التجريبي 4821",
  },
  {
    href: "/guest/sultan/",
    icon: QrCode,
    title: "صفحة الضيوف (QR)",
    text: "الضيف يمسح الرمز في الحفل ويشوف التغطية ويحجز لمناسبته.",
    tag: "تسويق مع كل مناسبة",
  },
];

const TRY = [
  "افتح موقع الإعلامي واطلب تغطية من النموذج.",
  "ادخل لوحة التحكم ← الطلبات، بتلقى طلبك وصل قبل الواتساب.",
  "من الإعدادات غيّر لون الهوية، وارجع للموقع.",
  "افتح بوابة العميل واختر صورك المفضلة.",
  "من التصاميم، نزّل إعلان «تغطيتنا الليلة» كصورة سناب.",
];

export default function Hub() {
  return (
    <main className="max-w-[880px] mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <header className="flex items-center gap-3 mb-8">
        <div>
          <div className="label">معاينة مبدئية · {PLATFORM.name}</div>
          <h1 className="text-[26px] sm:text-[32px] font-bold m-0 leading-tight">منصة الإعلاميين</h1>
        </div>
        <Logo h={64} variant="color" className="ms-auto" />
      </header>

      <p className="text-muted m-0 mb-8 max-w-[60ch]">
        كل إعلامي له موقعه بدومينه وهويته، ونظام واحد يدير فيه حجوزاته ومناسباته وتغطياته وفلوسه. هذي النسخة مبنية باسم «{TENANT.title}» وشعاره
        وألوانه، مع فيديو حقيقي من قناته. باقي المناسبات والأرقام تجريبية.
      </p>

      <div className="grid sm:grid-cols-2 gap-3">
        {SURFACES.map(({ href, icon: Icon, title, text, tag }) => (
          <Link key={href} href={href} className="card lift p-5 flex flex-col gap-3 group">
            <div className="flex items-center justify-between">
              <Icon size={22} strokeWidth={1.75} className="text-muted" aria-hidden="true" />
              <ArrowLeft size={18} className="text-faint group-hover:text-accent" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-[19px] font-semibold m-0 mb-1">{title}</h2>
              <p className="text-muted m-0 text-[15px]">{text}</p>
            </div>
            <span className="tag self-start">{tag}</span>
          </Link>
        ))}
      </div>

      <section className="card p-5 mt-6">
        <h2 className="text-[18px] font-semibold m-0 mb-3">جرّبها بهالترتيب</h2>
        <ol className="m-0 ps-5 space-y-2 text-[15px]">
          {TRY.map((t) => (
            <li key={t} className="text-muted">
              <span className="text-text">{t}</span>
            </li>
          ))}
        </ol>
        <p className="label mt-4 mb-0">التجربة تنحفظ في متصفحك فقط، وما فيه أي دفع أو رسائل حقيقية.</p>
      </section>
    </main>
  );
}
