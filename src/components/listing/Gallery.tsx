"use client";

import { ChevronLeft, Grid3x3 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { HeartButton } from "@/components/favorites";
import { Modal } from "@/components/ui/Modal";

/** Galería: mosaico 1 + 4 en escritorio, carrusel con contador en el celular y vista de todas las fotos. */
export function Gallery({ images, name, slug }: { images: string[]; name: string; slug: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const tiles = [...images, ...images].slice(0, 5);

  return (
    <>
      {/* Celular */}
      <div className="relative -mx-6 aspect-[4/3] md:hidden">
        <div
          ref={track}
          onScroll={() => track.current && setIndex(Math.round(track.current.scrollLeft / track.current.clientWidth))}
          className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto"
        >
          {images.map((src, i) => (
            <button key={i} type="button" onClick={() => setOpen(true)} className="relative h-full w-full shrink-0 snap-start" aria-label={`Ver foto ${i + 1}`}>
              <Image src={src} alt={i === 0 ? name : ""} fill priority={i === 0} sizes="100vw" className="object-cover" />
            </button>
          ))}
        </div>
        <span className="absolute bottom-4 right-4 rounded-md bg-black/60 px-2.5 py-1 text-xs font-semibold text-white tabular">
          {index + 1} / {images.length}
        </span>
        <Link href="/" aria-label="Volver a las canchas" className="press absolute left-3 top-3 grid size-9 place-items-center rounded-full bg-white shadow-pill">
          <ChevronLeft className="size-4" strokeWidth={2.6} />
        </Link>
        <HeartButton slug={slug} name={name} />
      </div>

      {/* Escritorio */}
      <div className="relative hidden h-[min(56vh,520px)] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-2xl md:grid">
        {tiles.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setOpen(true)}
            className={`group relative overflow-hidden bg-surface-3 ${i === 0 ? "col-span-2 row-span-2" : ""}`}
            aria-label={i === 0 ? "Ver todas las fotos" : `Ver foto ${i + 1}`}
          >
            <Image
              src={src}
              alt={i === 0 ? name : ""}
              fill
              priority={i === 0}
              sizes={i === 0 ? "50vw" : "25vw"}
              className="object-cover transition-[filter] duration-200 group-hover:brightness-90"
            />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="press absolute bottom-6 right-6 flex h-9 items-center gap-2 rounded-lg border border-ink bg-white px-4 text-sm font-semibold hover:bg-surface-2"
        >
          <Grid3x3 className="size-4" strokeWidth={2} />
          Mostrar todas las fotos
        </button>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} full>
        <div className="mx-auto max-w-3xl px-6 py-8">
          <button type="button" onClick={() => setOpen(false)} className="mb-6 flex items-center gap-2 text-sm font-semibold hover:underline md:hidden">
            <ChevronLeft className="size-4" /> Volver
          </button>
          <h2 className="mb-6 text-[26px] font-semibold">Fotos de {name}</h2>
          <div className="grid grid-cols-2 gap-2">
            {images.map((src, i) => (
              <div key={i} className={`relative overflow-hidden rounded-lg bg-surface-3 ${i % 3 === 0 ? "col-span-2 aspect-[3/2]" : "aspect-square"}`}>
                <Image src={src} alt={`${name}, foto ${i + 1}`} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </>
  );
}
