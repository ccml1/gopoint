"use client";

import { ChevronDown, Minus, Plus } from "lucide-react";
import Link from "next/link";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Calendar, HourGrid, fromISO, longDate, shortDate, toISO } from "@/components/ui/Calendar";
import { type Court, SERVICE_FEE, formatSoles, priceFor } from "@/lib/data";

type State = {
  day: Date | null;
  hour: string | null;
  duration: number;
  setDay: (d: Date) => void;
  setHour: (h: string) => void;
  setDuration: (n: number) => void;
};

const Ctx = createContext<State | null>(null);
const useBooking = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useBooking fuera de BookingProvider");
  return c;
};

export function BookingProvider({ children, initialDay, initialHour }: { children: React.ReactNode; initialDay?: string; initialHour?: string }) {
  const [day, setDay] = useState<Date | null>(fromISO(initialDay));
  const [hour, setHour] = useState<string | null>(initialHour ?? null);
  const [duration, setDuration] = useState(1);
  return <Ctx.Provider value={{ day, hour, duration, setDay, setHour, setDuration }}>{children}</Ctx.Provider>;
}

/** Horas ocupadas de prueba, estables por cancha y día. */
export function busyHours(court: Court, day: Date | null) {
  if (!day) return [];
  const seed = day.getDate() + court.slug.length;
  return Array.from({ length: 18 }, (_, i) => `${String(i + 6).padStart(2, "0")}:00`).filter((_, i) => (seed + i * 7) % 5 === 0);
}

function useTotals(court: Court) {
  const { hour, duration } = useBooking();
  const rate = priceFor(court, hour);
  const subtotal = rate * duration;
  return { rate, subtotal, total: subtotal + SERVICE_FEE };
}

const durationLabel = (n: number) => (n === 1 ? "1 hora" : n % 1 ? `${Math.floor(n)} h 30 min` : `${n} horas`);

export function checkoutHref(court: Court, day: Date | null, hour: string | null, duration: number) {
  const p = new URLSearchParams({ cancha: court.slug });
  if (day) p.set("dia", toISO(day));
  if (hour) p.set("hora", hour);
  p.set("duracion", String(duration));
  return `/pago?${p.toString()}`;
}

/** Tarjeta de reserva fija (columna derecha en escritorio). */
export function BookingCard({ court }: { court: Court }) {
  const { day, hour, duration, setDay, setHour, setDuration } = useBooking();
  const { rate, subtotal, total } = useTotals(court);
  const [panel, setPanel] = useState<"day" | "hour" | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const busy = useMemo(() => busyHours(court, day), [court, day]);
  const ready = !!day && !!hour;

  useEffect(() => {
    if (!panel) return;
    const onDown = (e: PointerEvent) => ref.current && !ref.current.contains(e.target as Node) && setPanel(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [panel]);

  return (
    <div ref={ref} className="relative rounded-2xl border border-line bg-white p-6 shadow-card">
      <p className="flex items-baseline gap-1.5">
        <span className="text-[22px] font-semibold tabular">{formatSoles(rate)}</span>
        <span className="text-ink-2">hora</span>
        {!hour && <span className="ml-auto text-sm text-ink-2">noche {formatSoles(court.priceNight)}</span>}
        {hour && <span className="ml-auto text-sm text-ink-2">{parseInt(hour, 10) >= 18 ? "Tarifa de noche" : "Tarifa de día"}</span>}
      </p>

      <div className="mt-6 overflow-hidden rounded-xl border border-ink-3">
        <div className="grid grid-cols-2">
          <button
            type="button"
            onClick={() => setPanel(panel === "day" ? null : "day")}
            aria-expanded={panel === "day"}
            className={`px-3 py-2.5 text-left transition-colors ${panel === "day" ? "rounded-lg outline outline-2 outline-ink" : "hover:bg-surface-2"}`}
          >
            <span className="block text-[10px] font-bold uppercase tracking-wide">Día</span>
            <span className={`block truncate text-sm ${day ? "" : "text-ink-2"}`}>{day ? shortDate(day) : "Agregar fecha"}</span>
          </button>
          <button
            type="button"
            onClick={() => setPanel(panel === "hour" ? null : "hour")}
            aria-expanded={panel === "hour"}
            className={`border-l border-ink-3 px-3 py-2.5 text-left transition-colors ${panel === "hour" ? "rounded-lg outline outline-2 outline-ink" : "hover:bg-surface-2"}`}
          >
            <span className="block text-[10px] font-bold uppercase tracking-wide">Hora</span>
            <span className={`block text-sm tabular ${hour ? "" : "text-ink-2"}`}>{hour ?? "Agregar hora"}</span>
          </button>
        </div>
        <div className="flex items-center justify-between border-t border-ink-3 px-3 py-2.5">
          <span>
            <span className="block text-[10px] font-bold uppercase tracking-wide">Duración</span>
            <span className="block text-sm">{durationLabel(duration)}</span>
          </span>
          <span className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Reducir duración"
              disabled={duration <= 1}
              onClick={() => setDuration(duration - 0.5)}
              className="press grid size-8 place-items-center rounded-full border border-ink-3 text-ink-2 hover:border-ink hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Minus className="size-3.5" strokeWidth={2.4} />
            </button>
            <button
              type="button"
              aria-label="Aumentar duración"
              disabled={duration >= 3}
              onClick={() => setDuration(duration + 0.5)}
              className="press grid size-8 place-items-center rounded-full border border-ink-3 text-ink-2 hover:border-ink hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Plus className="size-3.5" strokeWidth={2.4} />
            </button>
          </span>
        </div>
      </div>

      {panel === "day" && (
        <div className="absolute right-0 top-[132px] z-30 w-[360px] origin-top-right animate-pop rounded-2xl bg-white p-6 shadow-float">
          <Calendar
            value={day}
            onChange={(d) => {
              setDay(d);
              setPanel("hour");
            }}
          />
        </div>
      )}
      {panel === "hour" && (
        <div className="absolute right-0 top-[132px] z-30 w-[360px] origin-top-right animate-pop rounded-2xl bg-white p-5 shadow-float">
          <p className="mb-1 font-semibold">{day ? `Horas libres el ${longDate(day)}` : "Elige una hora"}</p>
          <p className="mb-4 text-sm text-ink-2">Las horas tachadas ya están reservadas.</p>
          <HourGrid
            value={hour}
            busy={busy}
            columns="grid-cols-3"
            onChange={(h) => {
              setHour(h);
              setPanel(null);
            }}
          />
        </div>
      )}

      {ready ? (
        <Link href={checkoutHref(court, day, hour, duration)} className="press mt-4 grid h-12 place-items-center rounded-lg bg-brand-gradient font-semibold text-white transition-[filter] hover:brightness-110">
          Reservar
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => setPanel(day ? "hour" : "day")}
          className="press mt-4 h-12 w-full rounded-lg bg-brand-gradient font-semibold text-white transition-[filter] hover:brightness-110"
        >
          Comprobar disponibilidad
        </button>
      )}

      {ready && (
        <>
          <p className="mt-3 text-center text-sm text-ink-2">Todavía no se te cobrará nada</p>
          <dl className="mt-5 space-y-3 text-[15px]">
            <div className="flex justify-between">
              <dt className="underline">
                {formatSoles(rate)} × {durationLabel(duration)}
              </dt>
              <dd className="tabular">{formatSoles(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="underline">Comisión de servicio GoPoint</dt>
              <dd className="tabular">{formatSoles(SERVICE_FEE)}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-4 font-semibold">
              <dt>Total</dt>
              <dd className="tabular">{formatSoles(total)}</dd>
            </div>
          </dl>
        </>
      )}
    </div>
  );
}

/** Sección "Elige tu horario" dentro del contenido (calendario + horas libres). */
export function AvailabilitySection({ court }: { court: Court }) {
  const { day, hour, setDay, setHour } = useBooking();
  const busy = useMemo(() => busyHours(court, day), [court, day]);
  return (
    <section className="py-10">
      <h2 className="text-[22px] font-semibold">{day ? `Horarios para el ${longDate(day)}` : "Elige tu día"}</h2>
      <p className="mt-1 text-ink-2">{day ? "Toca una hora libre para agregarla a tu reserva." : "Selecciona una fecha para ver las horas libres."}</p>
      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="max-w-[360px]">
          <Calendar value={day} onChange={setDay} />
        </div>
        <div className={day ? "" : "pointer-events-none opacity-40"} aria-disabled={!day}>
          <HourGrid value={hour} onChange={setHour} busy={busy} columns="grid-cols-3" />
        </div>
      </div>
    </section>
  );
}

/** Barra inferior fija en el celular con precio y botón de reserva. */
export function MobileBookingBar({ court }: { court: Court }) {
  const { day, hour, duration } = useBooking();
  const { rate, total } = useTotals(court);
  const ready = !!day && !!hour;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line-soft bg-white px-6 py-3 pb-[calc(12px+env(safe-area-inset-bottom))] lg:hidden">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate">
            <b className="tabular">{formatSoles(ready ? total : rate)}</b> <span className="text-sm">{ready ? "total" : "hora"}</span>
          </p>
          <p className="truncate text-sm font-semibold underline">
            {ready ? `${shortDate(day!)} · ${hour} · ${durationLabel(duration)}` : "Elige día y hora"}
          </p>
        </div>
        {ready ? (
          <Link href={checkoutHref(court, day, hour, duration)} className="press grid h-12 shrink-0 place-items-center rounded-lg bg-brand-gradient px-7 font-semibold text-white">
            Reservar
          </Link>
        ) : (
          <a href="#horarios" className="press flex h-12 shrink-0 items-center gap-1 rounded-lg bg-brand-gradient px-6 font-semibold text-white">
            Ver horarios
            <ChevronDown className="size-4" />
          </a>
        )}
      </div>
    </div>
  );
}
