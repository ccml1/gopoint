import { CalendarDays, Clock3, CreditCard, MapPin } from "lucide-react";
import Image from "next/image";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import { ButtonLink } from "@/components/ui/Button";
import { fromISO, longDate } from "@/lib/dates";
import { SERVICE_FEE, formatSoles, getCourt, priceFor } from "@/lib/data";

export const metadata = { title: "Reserva confirmada" };

type Params = { cancha?: string; dia?: string; hora?: string; duracion?: string };

export default async function ResumenPage({ searchParams }: { searchParams: Promise<Params> }) {
  const sp = await searchParams;
  const court = getCourt(sp.cancha);
  const day = fromISO(sp.dia) ?? new Date(2025, 2, 15);
  const hour = sp.hora ?? "20:00";
  const duration = Number(sp.duracion) || 1;
  const rate = priceFor(court, hour);
  const subtotal = rate * duration;
  const durLabel = duration === 1 ? "1 hora" : duration % 1 ? `${Math.floor(duration)} h 30 min` : `${duration} horas`;

  const rows = [
    { Icon: CalendarDays, t: "Fecha", v: longDate(day) },
    { Icon: Clock3, t: "Hora", v: `${hour} · ${durLabel}` },
    { Icon: MapPin, t: "Dirección", v: `${court.address}, Lima` },
    { Icon: CreditCard, t: "Método de pago", v: "Tarjeta de crédito" },
  ];

  return (
    <>
      <Header mode="simple" />
      <main className="mx-auto max-w-[720px] px-6 pb-20 pt-10 md:pt-16">
        <div className="flex flex-col items-center text-center">
          <svg viewBox="0 0 56 56" className="size-16" aria-hidden>
            <circle cx="28" cy="28" r="28" className="fill-brand" />
            <path
              d="M17 29l7.5 7.5L40 21"
              fill="none"
              stroke="#fff"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="48"
              className="animate-[check-draw_500ms_var(--ease-out-expo)_150ms_both]"
            />
          </svg>
          <h1 className="mt-5 text-[32px] font-bold tracking-[-0.025em]">¡Reserva confirmada!</h1>
          <p className="mt-2 text-ink-2">
            Te enviamos los detalles a tu correo. Código de reserva <b className="text-ink tabular">GP-002</b>
          </p>
        </div>

        <article className="mt-10 overflow-hidden rounded-2xl border border-line">
          <div className="relative aspect-[21/9] bg-surface-3">
            <Image src={court.images[0]} alt={court.name} fill sizes="720px" className="object-cover" priority />
          </div>
          <div className="p-6">
            <p className="text-sm text-ink-2">Cancha de {court.sport.toLowerCase()}</p>
            <h2 className="text-[22px] font-semibold">{court.name}</h2>
            <dl className="mt-6 grid gap-5 sm:grid-cols-2">
              {rows.map(({ Icon, t, v }) => (
                <div key={t} className="flex gap-3">
                  <Icon className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
                  <div>
                    <dt className="text-sm font-semibold">{t}</dt>
                    <dd className="text-sm text-ink-2 first-letter:uppercase">{v}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <dl className="mt-6 space-y-2 border-t border-line pt-6 text-[15px]">
              <div className="flex justify-between">
                <dt>
                  {formatSoles(rate)} × {durLabel}
                </dt>
                <dd className="tabular">{formatSoles(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Comisión de servicio</dt>
                <dd className="tabular">{formatSoles(SERVICE_FEE)}</dd>
              </div>
              <div className="flex justify-between pt-2 font-semibold">
                <dt>Total pagado</dt>
                <dd className="tabular">{formatSoles(subtotal + SERVICE_FEE)}</dd>
              </div>
            </dl>
          </div>
        </article>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <ButtonLink href="/mis-reservas" variant="dark">
            Ver mis reservas
          </ButtonLink>
          <ButtonLink href="/jugadores" variant="outline">
            Invitar jugadores al partido
          </ButtonLink>
        </div>
      </main>
      <Footer />
      <MobileTabBar />
    </>
  );
}
