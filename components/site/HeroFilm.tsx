"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { YtThumb } from "@/components/YtThumb";

/** إطار سينمائي (2.39:1) لفيلمه الحقيقي. الصورة من يوتيوب، والفيديو يشتغل بالضغط. */
export function HeroFilm({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="m-0 film-open">
      <div className="relative w-full aspect-[2.39/1] overflow-hidden rounded-[6px] bg-black shadow-[0_30px_80px_-30px_rgba(0,0,0,.7)]">
        {playing ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 w-full h-full p-0 border-0 cursor-pointer"
            aria-label={`شغّل الفيلم: ${title}`}
          >
            <span className="absolute inset-0 overflow-hidden">
              <YtThumb id={id} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </span>
            <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full grid place-items-center bg-[rgba(242,239,232,.92)] text-[#1E3845] transition-transform group-hover:scale-105">
                <Play size={28} fill="currentColor" aria-hidden="true" className="-translate-x-[2px]" />
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mt-3 text-[15px]">
        <span className="text-text font-medium">{title}</span>
        <span className="text-muted">آخر فيلم، من قناته على يوتيوب</span>
      </figcaption>
    </figure>
  );
}
