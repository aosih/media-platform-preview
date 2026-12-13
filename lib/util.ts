import { TENANT } from "./config";

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (p: string) => `${BASE}${p}`;
export const img = (name: string, small = false) => asset(`/img/${name}${small ? "-s" : ""}.jpg`);

export const waLink = (text: string, phone = TENANT.whatsapp) =>
  phone ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}` : `https://wa.me/?text=${encodeURIComponent(text)}`;
