"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

const WEEK = ["L", "M", "M", "J", "V", "S", "D"];
const monthFmt = new Intl.DateTimeFormat("es-PE", { month: "long", year: "numeric" });

export { startOfDay, sameDay, toISO, fromISO, shortDate, longDate } from "@/lib/dates";
import { longDate, sameDay, startOfDay } from "@/lib/dates";

function Month({
  year,
  month,
  value,
  onChange,
  today,
}: {
  year: number;
  month: number;
  value: Date | null;
  onChange: (d: Date) => void;
  today: Date;
}) {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7; // lunes primero
  const days = new Date(year, month + 1, 0).getDate();
  const label = monthFmt.format(first);

  return (
    <div className="w-full">
      <p className="mb-4 text-center text-base font-semibold first-letter:uppercase">{label}</p>
      <div className="grid grid-cols-7 text-center text-xs font-semibold text-ink-2">
        {WEEK.map((d, i) => (
          <span key={i} className="pb-2">
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-0.5">
        {Array.from({ length: offset }, (_, i) => (
          <span key={`e${i}`} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const date = new Date(year, month, i + 1);
          const past = date < today;
          const selected = sameDay(date, value);
          const isToday = sameDay(date, today);
          return (
            <button
              key={i}
              type="button"
              disabled={past}
              onClick={() => onChange(date)}
              aria-pressed={selected}
              aria-label={longDate(date)}
              className={`mx-auto grid size-11 place-items-center rounded-full text-sm font-semibold transition-colors ${
                past
                  ? "cursor-not-allowed text-ink-3 line-through decoration-ink-3/60"
                  : selected
                    ? "bg-ink text-white"
                    : "hover:outline hover:outline-1 hover:outline-ink"
              } ${isToday && !selected ? "underline decoration-2 underline-offset-4" : ""}`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Calendar({
  value,
  onChange,
  months = 1,
}: {
  value: Date | null;
  onChange: (d: Date) => void;
  months?: 1 | 2;
}) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [cursor, setCursor] = useState(() => {
    const base = value ?? today;
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });
  const atMin = cursor.getFullYear() === today.getFullYear() && cursor.getMonth() === today.getMonth();
  const next = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Mes anterior"
        disabled={atMin}
        onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
        className="press absolute left-0 top-[-6px] grid size-8 place-items-center rounded-full hover:bg-surface-3 disabled:opacity-30"
      >
        <ChevronLeft className="size-4" strokeWidth={2.4} />
      </button>
      <button
        type="button"
        aria-label="Mes siguiente"
        onClick={() => setCursor(next)}
        className="press absolute right-0 top-[-6px] grid size-8 place-items-center rounded-full hover:bg-surface-3"
      >
        <ChevronRight className="size-4" strokeWidth={2.4} />
      </button>
      <div className={`grid gap-10 ${months === 2 ? "md:grid-cols-2" : ""}`}>
        <Month year={cursor.getFullYear()} month={cursor.getMonth()} value={value} onChange={onChange} today={today} />
        {months === 2 && (
          <div className="hidden md:block">
            <Month year={next.getFullYear()} month={next.getMonth()} value={value} onChange={onChange} today={today} />
          </div>
        )}
      </div>
    </div>
  );
}

export const HOURS = Array.from({ length: 18 }, (_, i) => `${String(i + 6).padStart(2, "0")}:00`);

export function hourLabel(h: string) {
  const n = parseInt(h, 10);
  const suffix = n >= 12 ? "p. m." : "a. m.";
  const h12 = n % 12 === 0 ? 12 : n % 12;
  return `${h12}:00 ${suffix}`;
}

/** Selector de horas en chips; marca horas ocupadas según la cancha (datos de prueba). */
export function HourGrid({
  value,
  onChange,
  busy = [],
  columns = "grid-cols-3 sm:grid-cols-4",
}: {
  value: string | null;
  onChange: (h: string) => void;
  busy?: string[];
  columns?: string;
}) {
  return (
    <div className={`grid gap-2 ${columns}`}>
      {HOURS.map((h) => {
        const isBusy = busy.includes(h);
        const selected = value === h;
        return (
          <button
            key={h}
            type="button"
            disabled={isBusy}
            aria-pressed={selected}
            onClick={() => onChange(h)}
            className={`press h-11 rounded-full border text-sm font-semibold tabular transition-colors ${
              isBusy
                ? "cursor-not-allowed border-line-soft text-ink-3 line-through"
                : selected
                  ? "border-ink bg-ink text-white"
                  : "border-line hover:border-ink"
            }`}
          >
            {h}
          </button>
        );
      })}
    </div>
  );
}
