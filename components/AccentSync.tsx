"use client";

import { useEffect } from "react";
import { useAccent } from "@/lib/store";

/** يطبّق لون هوية الإعلامي المحفوظ على كل الصفحات */
export function AccentSync() {
  const [accent] = useAccent();
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", accent);
  }, [accent]);
  return null;
}
