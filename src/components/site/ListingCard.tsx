"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { HeartButton } from "@/components/favorites";
import { type Court, formatSoles } from "@/lib/data";

/** Tarjeta de cancha: carrusel deslizable (scroll-snap nativo), favorito y datos clave. */
export function ListingCard({ court, priority = false }: { court: Court; priority?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = court.images.length;

  const go = (dir: 1 | -1, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: el.clientWidth * Math.max(0, Math.min(count - 1, index + dir)), behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <Link href={`/canchas/${court.slug}`} className="group block rounded-xl focus-visible:outline-offset-4">
      <div className="relative aspect-[20/19] overflow-hidden rounded-xl bg-surface-3">
        <div ref={track} onScroll={onScroll} className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto">
          {court.images.map((src, i) => (
            <div key={i} className="relative h-full w-full shrink-0 snap-start">
              <Image
                src={src}
                alt={i === 0 ? `${court.name}, ${court.district}` : ""}
                fill
                priority={priority && i === 0}
                sizes="(min-width: 1640px) 20vw, (min-width: 1128px) 25vw, (min-width: 745px) 33vw, (min-width: 550px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {court.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[13px] font-semibold shadow-pill">
            {court.badge}
          </span>
        )}
        <HeartButton slug={court.slug} name={court.name} />

        {index > 0 && (
          <button
            type="button"
            onClick={(e) => go(-1, e)}
            aria-label="Foto anterior"
            className="press absolute left-3 top-1/2 hidden size-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 opacity-0 shadow-pill transition-opacity group-hover:opacity-100 md:grid"
          >
            <ChevronLeft className="size-4" strokeWidth={2.6} />
          </button>
        )}
        {index < count - 1 && (
          <button
            type="button"
            onClick={(e) => go(1, e)}
            aria-label="Foto siguiente"
            className="press absolute right-3 top-1/2 hidden size-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 opacity-0 shadow-pill transition-opacity group-hover:opacity-100 md:grid"
          >
            <ChevronRight className="size-4" strokeWidth={2.6} />
          </button>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5" aria-hidden>
          {court.images.map((_, i) => (
            <span
              key={i}
              className={`size-1.5 rounded-full bg-white transition-[opacity,transform] duration-200 ${i === index ? "scale-110 opacity-100" : "opacity-60"}`}
            />
          ))}
        </div>
      </div>

      <div className="mt-3 text-[15px] leading-[1.3]">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate font-semibold">{court.name}</h3>
          <span className="flex shrink-0 items-center gap-1 tabular">
            <Star className="size-3.5 fill-ink" strokeWidth={0} />
            {court.rating.toFixed(2).replace(/0$/, "")}
          </span>
        </div>
        <p className="truncate text-ink-2">
          {court.sport} · {court.district}
        </p>
        <p className="text-ink-2">{court.hours}</p>
        <p className="mt-1.5">
          <span className="font-semibold tabular">{formatSoles(court.priceDay)}</span> hora
          <span className="text-ink-2"> · noche {formatSoles(court.priceNight)}</span>
        </p>
      </div>
    </Link>
  );
}
