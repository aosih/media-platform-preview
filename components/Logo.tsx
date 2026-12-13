import { TENANT } from "@/lib/config";
import { asset } from "@/lib/util";

/** شعار الإعلامي (الخط العربي) — أبيض، ملون أو داكن */
export function Logo({ h = 40, variant = "white", className = "" }: { h?: number; variant?: "white" | "color" | "ink"; className?: string }) {
  const src = variant === "color" ? TENANT.logoColor : variant === "ink" ? TENANT.logoInk : TENANT.logo;
  return <img src={asset(src)} alt={TENANT.name} height={h} style={{ height: h, width: "auto" }} className={className} />;
}
