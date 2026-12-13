import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AccentSync } from "@/components/AccentSync";
import { PLATFORM, TENANT } from "@/lib/config";

export const metadata: Metadata = {
  title: `${TENANT.name} — معاينة ${PLATFORM.name}`,
  description: "معاينة مبدئية لمنصة الإعلاميين: الموقع الشخصي، الحجوزات، بوابة العميل، ولوحة التحكم.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e1113",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <AccentSync />
        {children}
      </body>
    </html>
  );
}
