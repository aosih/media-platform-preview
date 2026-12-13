"use client";

import { useCallback, useEffect, useState } from "react";
import { TENANT } from "./config";
import type { BookingRequest } from "./data";

const PREFIX = "sit-preview:";

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key: string, value: unknown) => {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent("sit-store", { detail: key }));
  } catch {
    /* المتصفح يمنع التخزين — نكمل بدون حفظ */
  }
};

/** قيمة محفوظة في المتصفح، تتحدث بين الصفحات والتبويبات */
export function useLocal<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);

  useEffect(() => {
    setValue(read(key, initial));
    const sync = (e: Event) => {
      const k = (e as CustomEvent).detail ?? (e as StorageEvent).key?.replace(PREFIX, "");
      if (!k || k === key) setValue(read(key, initial));
    };
    window.addEventListener("sit-store", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("sit-store", sync);
      window.removeEventListener("storage", sync);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const v = typeof next === "function" ? (next as (p: T) => T)(read(key, initial)) : next;
      write(key, v);
      setValue(v);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key]
  );

  return [value, set] as const;
}

export const useAccent = () => useLocal<string>("accent", TENANT.accent);
export const useSiteRequests = () => useLocal<BookingRequest[]>("requests", []);
export const useReqStatus = () => useLocal<Record<string, BookingRequest["status"]>>("req-status", {});

