import Image from "next/image";
import Link from "next/link";
import type { Court } from "@/lib/data";

export function CourtCard({
  court,
  image,
  rounded = false,
}: {
  court: Court;
  /** Permite sustituir la foto (las pantallas de búsqueda usan otra imagen). */
  image?: string;
  rounded?: boolean;
}) {
  return (
    <Link href={`/canchas/${court.slug}`} className="group block rounded-[12px]">
      <div
        className={`relative aspect-square w-full overflow-hidden bg-grey-1 ${rounded ? "aspect-[265/267] rounded-[10px]" : ""}`}
      >
        <Image
          src={image ?? court.image}
          alt={`Cancha ${court.name}`}
          fill
          sizes="(min-width: 1024px) 265px, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-[14px] flex items-start justify-between gap-2">
        <p
          className={`min-w-0 font-medium leading-[15px] text-black lg:whitespace-nowrap ${court.small ? "text-[11px]" : "text-[12px]"}`}
        >
          {court.name}
        </p>
        <p className="flex shrink-0 items-center gap-[3px] text-[11px] leading-[14px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/home/a454c.png" alt="" width={10} height={10} className="size-[10px]" />
          <span className="tabular">{court.rating}</span>
        </p>
      </div>
      <p className="mt-[3px] text-[10px] font-medium leading-[12px] text-meta">{court.hours}</p>
      <p className="mt-[9px] text-[12px] font-medium leading-[15px] text-black">{court.price}</p>
    </Link>
  );
}

/** Grilla de canchas + "Sigue explorando las demas canchas" (Página principal y búsquedas). */
export function CourtsSection({
  courts,
  image,
  rounded,
}: {
  courts: Court[];
  image?: string;
  rounded?: boolean;
}) {
  return (
    <section aria-label="Canchas disponibles" className="mx-auto max-w-[1441px] px-4 sm:px-6 lg:pl-[79px] lg:pr-[83px]">
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-[clamp(24px,5.1vw,74px)]">
        {courts.map((c) => (
          <CourtCard key={c.slug} court={c} image={image} rounded={rounded} />
        ))}
      </div>
      <div className="flex flex-col items-center pb-[46px] pt-[66px] lg:pt-[72px]">
        <h2 className="text-center text-[18px] font-bold leading-[22px]">Sigue explorando las demas canchas</h2>
        <Link
          href="/buscar/ubicacion"
          className="mt-[18px] grid h-[50px] w-[168px] place-items-center rounded-[8px] bg-black text-[18px] font-bold text-white transition-[background-color,transform] duration-150 hover:bg-[#222] active:scale-[0.97]"
        >
          Mostrar más
        </Link>
      </div>
    </section>
  );
}
