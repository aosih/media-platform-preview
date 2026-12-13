"use client";

import { useState } from "react";

/** صورة فيديو يوتيوب بدقة عالية، وإذا ما توفرت نرجع للأصغر ونقص الأشرطة السوداء */
export function YtThumb({ id, className = "" }: { id: string; className?: string }) {
  const [hi, setHi] = useState(true);
  return (
    <img
      src={`https://i.ytimg.com/vi/${id}/${hi ? "maxresdefault" : "hqdefault"}.jpg`}
      alt=""
      loading="lazy"
      onError={() => setHi(false)}
      onLoad={(e) => {
        if (hi && e.currentTarget.naturalWidth <= 120) setHi(false);
      }}
      className={className}
      style={hi ? undefined : { transform: "scale(1.34)" }}
    />
  );
}
