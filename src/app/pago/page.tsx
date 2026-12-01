import { ChevronLeft, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { fromISO, longDate } from "@/lib/dates";
import { SERVICE_FEE, formatSoles, getCourt, priceFor } from "@/lib/data";
import { PaymentForm } from "./PaymentForm";

export const metadata = { title: "Confirma y paga" };

type Params = { cancha?: string; dia?: string; hora?: string; duracion?: string };

export default async function PagoPage({ searchParams }: { searchParams: Promise<Params> }) {
  const sp = await searchParams;
  const court = getCourt(sp.cancha);
  const day = fromISO(sp.dia) ?? new Date(2025, 2, 15);
  const hour = sp.hora ?? "20:00";
  const duration = Number(sp.duracion) || 1;
  const rate = priceFor(court, hour);
  const subtotal = rate * duration;
  const total = subtotal + SERVICE_FEE;
  const durLabel = duration === 1 ? "1 hora" : duration % 1 ? `${Math.floor(duration)} h 30 min` : `${duration} horas`;
  const back = `/canchas/${court.slug}?dia=${sp.dia ?? ""}&hora=${hour}`;
  const next = `/pago/resumen?${new URLSearchParams({ cancha: court.slug, dia: sp.dia ?? "2025-03-15", hora: hour, duracion: String(duration) })}`;

  return (
    <>
      <Header mode="simple" />
      <main className="mx-auto max-w-[1120px] px-6 pb-20 pt-8 md:px-10 md:pt-14">
        <div className="flex items-center gap-2 md:-ml-14">
          <Link href={back} aria-label="Volver a la cancha" className="press grid size-10 place-items-center rounded-full hover:bg-surface-3">
            <ChevronLeft className="size-5" strokeWidth={2.4} />
          </Link>
          <h1 className="text-[26px] font-semibold md:text-[32px]">Confirma y paga</h1>
        </div>

        <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-20">
          <div>
            <section className="border-b border-line pb-8">
              <h2 className="text-[22px] font-semibold">Tu reserva</h2>
              <dl className="mt-6 space-y-6">
                {[
                  { t: "Fecha", v: longDate(day) },
                  { t: "Hora", v: `${hour} · ${durLabel}` },
                ].map((r) => (
                  <div key={r.t} className="flex items-start justify-between gap-4">
                    <div>
                      <dt className="font-semibold">{r.t}</dt>
                      <dd className="text-ink-2 first-letter:uppercase">{r.v}</dd>
                    </div>
                    <Link href={back} className="font-semibold underline">
                      Editar
                    </Link>
                  </div>
                ))}
              </dl>
            </section>
            <div className="pt-8">
              <PaymentForm next={next} />
            </div>
          </div>

          <aside className="order-first lg:order-none">
            <div className="rounded-2xl border border-line p-6 lg:sticky lg:top-8">
              <div className="flex gap-4 border-b border-line pb-6">
                <div className="relative size-[104px] shrink-0 overflow-hidden rounded-xl">
                  <Image src={court.images[0]} alt="" fill sizes="104px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-ink-2">Cancha de {court.sport.toLowerCase()}</p>
                  <p className="font-semibold leading-snug">{court.name}</p>
                  <p className="text-sm text-ink-2">{court.district}, Lima</p>
                  <p className="mt-1 flex items-center gap-1 text-xs">
                    <Star className="size-3 fill-ink" strokeWidth={0} />
                    <b className="tabular">{court.rating}</b> <span className="text-ink-2">({court.reviews} reseñas)</span>
                  </p>
                </div>
              </div>
              <h2 className="pt-6 text-[22px] font-semibold">Detalles del precio</h2>
              <dl className="mt-4 space-y-3">
                <div className="flex justify-between">
                  <dt>
                    {formatSoles(rate)} × {durLabel}
                  </dt>
                  <dd className="tabular">{formatSoles(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="underline">Comisión de servicio GoPoint</dt>
                  <dd className="tabular">{formatSoles(SERVICE_FEE)}</dd>
                </div>
                <div className="flex justify-between border-t border-line pt-4 font-semibold">
                  <dt>Total (PEN)</dt>
                  <dd className="tabular">{formatSoles(total)}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
