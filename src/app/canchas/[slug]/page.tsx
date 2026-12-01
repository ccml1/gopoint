import { CalendarX2, Clock3, MapPin, Medal, ShieldCheck, Sparkles, Star } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { HeartButton } from "@/components/favorites";
import { AvailabilitySection, BookingCard, BookingProvider, MobileBookingBar } from "@/components/listing/Booking";
import { Amenities, ReadMore, ShareButton } from "@/components/listing/Details";
import { Gallery } from "@/components/listing/Gallery";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { PHOTOS, courts, ratingBreakdown, reviews } from "@/lib/data";

export function generateStaticParams() {
  return courts.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = courts.find((x) => x.slug === slug);
  return { title: c ? `${c.name} · ${c.district}` : "Cancha" };
}

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${n} de 5 estrellas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`size-2.5 ${i < n ? "fill-ink" : "fill-line"}`} strokeWidth={0} />
      ))}
    </span>
  );
}

export default async function CourtPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ dia?: string; hora?: string }>;
}) {
  const { slug } = await params;
  const { dia, hora } = await searchParams;
  const court = courts.find((c) => c.slug === slug);
  if (!court) notFound();
  const rating = court.rating.toFixed(2).replace(/0$/, "");

  const highlights = [
    court.amenities.includes("estacionamiento")
      ? { Icon: MapPin, title: "Llega sin complicaciones", text: "Estacionamiento gratuito en el mismo local." }
      : { Icon: MapPin, title: "Fácil de encontrar", text: `En ${court.district}, cerca de avenidas principales.` },
    court.amenities.includes("iluminacion")
      ? { Icon: Sparkles, title: "Ideal para jugar de noche", text: "Iluminación LED en todas las canchas." }
      : { Icon: Clock3, title: "Horario amplio", text: `Abierto de ${court.hours}.` },
    { Icon: CalendarX2, title: "Cancelación flexible", text: "Cancela gratis hasta 24 horas antes del partido." },
  ];

  return (
    <BookingProvider initialDay={dia} initialHour={hora}>
      <Header mode="compact" auth="player" />
      <main className="mx-auto max-w-[1120px] px-6 pb-28 md:px-10 lg:pb-16">
        {/* Título */}
        <div className="hidden pt-6 md:block">
          <h1 className="text-[26px] font-semibold">{court.name}</h1>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <p className="flex flex-wrap items-center gap-x-1.5 text-sm">
              <Star className="size-3.5 fill-ink" strokeWidth={0} />
              <span className="font-semibold tabular">{rating}</span>
              <span aria-hidden>·</span>
              <a href="#resenas" className="font-semibold underline">{court.reviews} reseñas</a>
              {court.badge === "Favorito de jugadores" && (
                <>
                  <span aria-hidden>·</span>
                  <span className="flex items-center gap-1"><Medal className="size-3.5" />Favorito de jugadores</span>
                </>
              )}
              <span aria-hidden>·</span>
              <a href="#ubicacion" className="font-semibold underline">{court.district}, Lima</a>
            </p>
            <div className="flex items-center gap-1">
              <ShareButton title={court.name} />
              <HeartButton slug={court.slug} name={court.name} variant="inline" />
            </div>
          </div>
        </div>

        <div className="mt-0 md:mt-6">
          <Gallery images={court.images} name={court.name} slug={court.slug} />
        </div>

        <div className="mt-6 grid gap-x-20 md:mt-10 lg:grid-cols-[minmax(0,1fr)_372px]">
          <div className="divide-y divide-line">
            {/* Resumen */}
            <section className="pb-8">
              <h1 className="mb-2 text-[26px] font-semibold md:hidden">{court.name}</h1>
              <h2 className="text-[22px] font-semibold">
                Cancha de {court.sport.toLowerCase()} en {court.district}
              </h2>
              <p className="mt-1 text-ink-2">
                {court.surface} · {court.amenities.includes("techada") ? "Techada" : "Al aire libre"} · Abierto {court.hours}
              </p>
              <p className="mt-2 flex items-center gap-1 text-sm font-semibold md:hidden">
                <Star className="size-3.5 fill-ink" strokeWidth={0} /> {rating} · <a href="#resenas" className="underline">{court.reviews} reseñas</a>
              </p>
              {court.badge === "Favorito de jugadores" && (
                <div className="mt-6 flex items-center gap-4 rounded-2xl border border-line p-5">
                  <Medal className="size-8 shrink-0 text-brand" strokeWidth={1.6} />
                  <p className="flex-1 font-semibold leading-snug">
                    Favorito de jugadores
                    <span className="block text-sm font-normal text-ink-2">Una de las canchas mejor valoradas de GoPoint.</span>
                  </p>
                  <p className="text-center">
                    <span className="block text-[22px] font-semibold tabular">{rating}</span>
                    <Stars n={5} />
                  </p>
                </div>
              )}
            </section>

            {/* Socio */}
            <section className="flex items-center gap-5 py-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/figma/home/95e86.png" alt="" width={44} height={44} className="size-11 rounded-full object-cover" />
              <div>
                <p className="font-semibold">Administrada por {court.host}</p>
                <p className="text-sm text-ink-2">
                  Socio verificado · {court.hostYears} {court.hostYears === 1 ? "año" : "años"} en GoPoint
                </p>
              </div>
            </section>

            {/* Destacados */}
            <section className="space-y-6 py-8">
              {highlights.map(({ Icon, title, text }) => (
                <div key={title} className="flex gap-6">
                  <Icon className="mt-0.5 size-6 shrink-0" strokeWidth={1.6} />
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm text-ink-2">{text}</p>
                  </div>
                </div>
              ))}
            </section>

            <section className="py-8">
              <ReadMore text={court.description} title="Acerca de esta cancha" />
            </section>

            <section className="py-10">
              <h2 className="text-[22px] font-semibold">Lo que ofrece este lugar</h2>
              <Amenities items={court.amenities} />
            </section>

            <div id="horarios" className="scroll-mt-24">
              <AvailabilitySection court={court} />
            </div>
          </div>

          {/* Tarjeta de reserva */}
          <aside className="hidden lg:block">
            <div className="sticky top-[112px] pb-10">
              <BookingCard court={court} />
              <p className="mt-6 flex items-center justify-center gap-2 text-sm text-ink-2">
                <ShieldCheck className="size-4" />
                Pago protegido con tarjeta, Yape o Plin
              </p>
            </div>
          </aside>
        </div>

        {/* Reseñas */}
        <section id="resenas" className="scroll-mt-24 border-t border-line py-12">
          <h2 className="flex items-center gap-2 text-[22px] font-semibold">
            <Star className="size-5 fill-ink" strokeWidth={0} />
            <span className="tabular">{rating}</span> · {court.reviews} reseñas
          </h2>
          <dl className="mt-8 grid gap-x-20 gap-y-4 sm:grid-cols-2">
            {ratingBreakdown.map((r) => (
              <div key={r.label} className="flex items-center justify-between gap-4">
                <dt>{r.label}</dt>
                <dd className="flex w-1/2 items-center gap-3">
                  <span className="h-1 flex-1 overflow-hidden rounded-full bg-line">
                    <span className="block h-full rounded-full bg-ink" style={{ width: `${(r.value / 5) * 100}%` }} />
                  </span>
                  <span className="w-7 text-right text-xs font-semibold tabular">{r.value.toFixed(1)}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 grid gap-x-20 gap-y-10 md:grid-cols-2">
            {reviews.map((r) => (
              <article key={r.name}>
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.avatar} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold">{r.name}</p>
                    <p className="text-sm text-ink-2">{r.place}</p>
                  </div>
                </div>
                <p className="mt-3 flex items-center gap-2 text-sm">
                  <Stars n={r.stars} />
                  <span aria-hidden>·</span>
                  <span className="font-semibold">{r.when}</span>
                </p>
                <p className="mt-2 max-w-[65ch] leading-relaxed">{r.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Ubicación */}
        <section id="ubicacion" className="scroll-mt-24 border-t border-line py-12">
          <h2 className="text-[22px] font-semibold">A dónde irás</h2>
          <p className="mt-2">{court.address}, Lima</p>
          <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl bg-surface-3 md:aspect-[21/9]">
            <Image src={PHOTOS.mapa} alt={`Mapa con la ubicación de ${court.name}`} fill sizes="(min-width: 1120px) 1040px, 100vw" className="object-cover" />
            <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand/20">
              <span className="grid size-10 place-items-center rounded-full bg-brand text-white shadow-card">
                <MapPin className="size-5" strokeWidth={2.2} />
              </span>
            </span>
          </div>
        </section>

        {/* Cosas que debes saber */}
        <section className="border-t border-line py-12">
          <h2 className="text-[22px] font-semibold">Cosas que debes saber</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {[
              { t: "Reglas de la cancha", items: ["Llega 10 minutos antes", "Solo zapatillas o chimpunes de caucho", "Máximo 14 jugadores por reserva"] },
              { t: "Seguridad", items: ["Vigilancia en el estacionamiento", "Botiquín de primeros auxilios", "Zona de casilleros"] },
              { t: "Política de cancelación", items: ["Cancelación gratuita hasta 24 h antes", "Después se cobra el 50 %", "Cambios de hora sin costo, según disponibilidad"] },
            ].map((b) => (
              <div key={b.t}>
                <h3 className="font-semibold">{b.t}</h3>
                <ul className="mt-3 space-y-2 text-ink-2">
                  {b.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <MobileBookingBar court={court} />
    </BookingProvider>
  );
}
