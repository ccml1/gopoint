"use client";

import { Clock, LocateFixed, MapPin, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Calendar, HourGrid, fromISO, shortDate, startOfDay, toISO } from "@/components/ui/Calendar";
import { districts } from "@/lib/data";

export type Field = "where" | "day" | "hour";

export type SearchValues = { where: string; day: Date | null; hour: string | null };

const recent = ["La Molina", "Santiago de Surco", "Ate Vitarte", "San Isidro"];

export function useSearchState(initial?: Partial<{ where: string; day: string; hour: string }>) {
  const [values, setValues] = useState<SearchValues>({
    where: initial?.where ?? "",
    day: fromISO(initial?.day),
    hour: initial?.hour ?? null,
  });
  return [values, setValues] as const;
}

export function searchHref(v: SearchValues) {
  const p = new URLSearchParams();
  if (v.where) p.set("distrito", v.where);
  if (v.day) p.set("dia", toISO(v.day));
  if (v.hour) p.set("hora", v.hour);
  const q = p.toString();
  return q ? `/?${q}#canchas` : "/#canchas";
}

function QuickDays({ value, onChange }: { value: Date | null; onChange: (d: Date) => void }) {
  const today = startOfDay(new Date());
  const tomorrow = new Date(today.getTime() + 86400000);
  const saturday = new Date(today);
  saturday.setDate(today.getDate() + ((6 - today.getDay() + 7) % 7 || 7));
  const opts = [
    { label: "Hoy", d: today },
    { label: "Mañana", d: tomorrow },
    { label: "Este sábado", d: saturday },
  ];
  return (
    <div className="flex flex-wrap gap-2">
      {opts.map((o) => {
        const active = value?.toDateString() === o.d.toDateString();
        return (
          <button
            key={o.label}
            type="button"
            onClick={() => onChange(o.d)}
            className={`press h-9 rounded-full border px-4 text-sm font-semibold ${
              active ? "border-ink bg-surface-2" : "border-line hover:border-ink"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function LocationList({ query, onPick }: { query: string; onPick: (d: string) => void }) {
  const q = query.trim().toLowerCase();
  const matches = q ? districts.filter((d) => d.toLowerCase().includes(q)) : [];
  const list = q ? matches : recent;
  return (
    <div>
      {!q && (
        <button
          type="button"
          onClick={() => onPick("La Molina")}
          className="flex w-full items-center gap-4 rounded-xl p-3 text-left hover:bg-surface-2"
        >
          <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand">
            <LocateFixed className="size-5" />
          </span>
          <span>
            <span className="block font-semibold">Cerca de mí</span>
            <span className="block text-sm text-ink-2">Usa tu ubicación actual</span>
          </span>
        </button>
      )}
      <p className="px-3 pb-2 pt-4 text-xs font-semibold text-ink-2">{q ? "Distritos" : "Búsquedas recientes"}</p>
      {list.length === 0 && <p className="px-3 py-2 text-sm text-ink-2">No encontramos ese distrito todavía.</p>}
      {list.map((d) => (
        <button
          key={d}
          type="button"
          onClick={() => onPick(d)}
          className="flex w-full items-center gap-4 rounded-xl p-3 text-left hover:bg-surface-2"
        >
          <span className="grid size-12 place-items-center rounded-xl bg-surface-3">
            {q ? <MapPin className="size-5" /> : <Clock className="size-5" />}
          </span>
          <span>
            <span className="block font-medium">{d}</span>
            <span className="block text-sm text-ink-2">Lima</span>
          </span>
        </button>
      ))}
    </div>
  );
}

/** Buscador segmentado (Dónde · Día · Hora) con paneles flotantes por segmento. */
export function SearchBar({
  initial,
  initialField = null,
  onDone,
  size = "lg",
}: {
  initial?: Partial<{ where: string; day: string; hour: string }>;
  initialField?: Field | null;
  onDone?: () => void;
  size?: "lg" | "md";
}) {
  const router = useRouter();
  const [values, setValues] = useSearchState(initial);
  const [active, setActive] = useState<Field | null>(initialField);
  const ref = useRef<HTMLDivElement>(null);
  const whereInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!active) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setActive(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [active]);

  useEffect(() => {
    if (active === "where") whereInput.current?.focus();
  }, [active]);

  const submit = () => {
    setActive(null);
    onDone?.();
    router.push(searchHref(values));
  };

  const h = size === "lg" ? "h-16" : "h-14";
  const seg = (f: Field) =>
    `relative flex h-full min-w-0 flex-col justify-center rounded-full text-left transition-[background-color,box-shadow] duration-200 ${
      active === f ? "bg-white shadow-float" : active ? "hover:bg-[#dddddd]" : "hover:bg-surface-3"
    }`;
  const label = "text-xs font-semibold text-ink";
  const hint = "truncate text-sm text-ink-2";

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[850px]">
      <div
        role="search"
        className={`grid ${h} grid-cols-[1.15fr_auto_1fr_auto_1.2fr] items-center rounded-full border border-line transition-colors duration-200 ${
          active ? "bg-surface-3" : "bg-white shadow-pill"
        }`}
      >
        <div className={seg("where")} onClick={() => setActive("where")}>
          <label htmlFor="sb-where" className={`${label} px-8`}>
            Dónde
          </label>
          <input
            id="sb-where"
            ref={whereInput}
            value={values.where}
            onChange={(e) => setValues((v) => ({ ...v, where: e.target.value }))}
            onFocus={() => setActive("where")}
            placeholder="Busca por distrito"
            autoComplete="off"
            className="w-full truncate bg-transparent px-8 text-sm text-ink outline-none placeholder:text-ink-2"
          />
          {values.where && active === "where" && (
            <button
              type="button"
              aria-label="Borrar distrito"
              onClick={(e) => {
                e.stopPropagation();
                setValues((v) => ({ ...v, where: "" }));
              }}
              className="absolute right-3 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full bg-surface-3 hover:bg-line"
            >
              <X className="size-3" strokeWidth={3} />
            </button>
          )}
        </div>
        <span aria-hidden className={`h-8 w-px bg-line ${active ? "opacity-0" : ""}`} />
        <button type="button" className={`${seg("day")} px-6`} onClick={() => setActive("day")} aria-expanded={active === "day"}>
          <span className={label}>Día</span>
          <span className={`${hint} ${values.day ? "font-medium text-ink" : ""}`}>{values.day ? shortDate(values.day) : "Agrega una fecha"}</span>
        </button>
        <span aria-hidden className={`h-8 w-px bg-line ${active ? "opacity-0" : ""}`} />
        <div className={`${seg("hour")} flex-row items-center gap-2 pl-6 pr-2`}>
          <button type="button" onClick={() => setActive("hour")} aria-expanded={active === "hour"} className="flex h-full min-w-0 flex-1 flex-col justify-center text-left">
            <span className={label}>Hora</span>
            <span className={`${hint} ${values.hour ? "font-medium text-ink" : ""}`}>{values.hour ?? "Agrega una hora"}</span>
          </button>
          <button
            type="button"
            onClick={submit}
            aria-label="Buscar canchas"
            className={`press flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-gradient font-semibold text-white transition-[width,filter] duration-300 ease-[var(--ease-out-expo)] hover:brightness-110 ${
              size === "lg" ? "h-12" : "h-10"
            } ${active ? "w-[116px]" : size === "lg" ? "w-12" : "w-10"}`}
          >
            <Search className="size-[18px] shrink-0" strokeWidth={2.6} />
            {active && <span className="animate-fade">Buscar</span>}
          </button>
        </div>
      </div>

      {active === "where" && (
        <div className="absolute left-0 top-[calc(100%+12px)] z-50 w-[420px] origin-top-left animate-pop rounded-[32px] bg-white p-5 shadow-float">
          <LocationList
            query={values.where}
            onPick={(d) => {
              setValues((v) => ({ ...v, where: d }));
              setActive("day");
            }}
          />
        </div>
      )}

      {active === "day" && (
        <div className="absolute left-1/2 top-[calc(100%+12px)] z-50 w-full -translate-x-1/2 origin-top animate-pop rounded-[32px] bg-white px-8 pb-6 pt-8 shadow-float">
          <Calendar
            months={2}
            value={values.day}
            onChange={(d) => {
              setValues((v) => ({ ...v, day: d }));
              setActive("hour");
            }}
          />
          <div className="mt-5 border-t border-line-soft pt-5">
            <QuickDays
              value={values.day}
              onChange={(d) => {
                setValues((v) => ({ ...v, day: d }));
                setActive("hour");
              }}
            />
          </div>
        </div>
      )}

      {active === "hour" && (
        <div className="absolute right-0 top-[calc(100%+12px)] z-50 w-[420px] origin-top-right animate-pop rounded-[32px] bg-white p-6 shadow-float">
          <p className="mb-1 font-semibold">¿A qué hora quieres jugar?</p>
          <p className="mb-4 text-sm text-ink-2">Desde las 18:00 se aplica la tarifa de noche.</p>
          <HourGrid
            value={values.hour}
            onChange={(hr) => setValues((v) => ({ ...v, hour: hr }))}
          />
        </div>
      )}
    </div>
  );
}

/** Píldora compacta (encabezado al hacer scroll y páginas internas). */
export function SearchPill({ onOpen, initial }: { onOpen: (f: Field) => void; initial?: Partial<{ where: string; day: string; hour: string }> }) {
  const day = fromISO(initial?.day);
  const part = "h-full px-4 text-sm font-semibold transition-colors hover:text-ink";
  return (
    <div className="flex h-12 items-center rounded-full border border-line bg-white pl-2 pr-2 shadow-pill transition-shadow hover:shadow-card">
      <button type="button" onClick={() => onOpen("where")} className={part}>
        {initial?.where || "Cualquier distrito"}
      </button>
      <span aria-hidden className="h-6 w-px bg-line" />
      <button type="button" onClick={() => onOpen("day")} className={part}>
        {day ? shortDate(day) : "Cualquier día"}
      </button>
      <span aria-hidden className="h-6 w-px bg-line" />
      <button type="button" onClick={() => onOpen("hour")} className={`${part} font-normal text-ink-2`}>
        {initial?.hour || "Cualquier hora"}
      </button>
      <button
        type="button"
        onClick={() => onOpen("where")}
        aria-label="Abrir buscador"
        className="press grid size-8 place-items-center rounded-full bg-brand-gradient text-white"
      >
        <Search className="size-3.5" strokeWidth={3} />
      </button>
    </div>
  );
}

/** Buscador a pantalla completa para el celular (pasos plegables, como en las apps de reservas). */
export function SearchSheet({
  open,
  onClose,
  initial,
  initialField = "where",
}: {
  open: boolean;
  onClose: () => void;
  initial?: Partial<{ where: string; day: string; hour: string }>;
  initialField?: Field;
}) {
  const router = useRouter();
  const [values, setValues] = useSearchState(initial);
  const [step, setStep] = useState<Field>(initialField);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  if (!open) return null;

  const card = (f: Field, title: string, summary: string, body: React.ReactNode) =>
    step === f ? (
      <section className="animate-pop rounded-3xl bg-white p-6 shadow-card">
        <h2 className="mb-5 text-2xl font-bold">{title}</h2>
        {body}
      </section>
    ) : (
      <button
        type="button"
        onClick={() => setStep(f)}
        className="flex h-14 w-full items-center justify-between rounded-2xl bg-white px-5 text-sm shadow-pill"
      >
        <span className="text-ink-2">{title.replace("¿", "").replace("?", "")}</span>
        <span className="font-semibold">{summary}</span>
      </button>
    );

  return (
    <div className="fixed inset-0 z-[90] flex animate-fade flex-col bg-surface-2 md:hidden" role="dialog" aria-modal="true" aria-label="Buscar canchas">
      <div className="flex h-16 items-center px-4">
        <button type="button" onClick={onClose} aria-label="Cerrar" className="press grid size-9 place-items-center rounded-full border border-line bg-white">
          <X className="size-4" strokeWidth={2.4} />
        </button>
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto px-3 pb-6">
        {card(
          "where",
          "¿Dónde quieres jugar?",
          values.where || "Cualquier distrito",
          <>
            <label className="flex h-14 items-center gap-3 rounded-xl border border-line px-4 focus-within:border-ink">
              <Search className="size-4" strokeWidth={2.6} />
              <input
                value={values.where}
                onChange={(e) => setValues((v) => ({ ...v, where: e.target.value }))}
                placeholder="Busca por distrito"
                className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-ink-2"
                autoFocus
              />
            </label>
            <div className="-mx-3 mt-2">
              <LocationList
                query={values.where}
                onPick={(d) => {
                  setValues((v) => ({ ...v, where: d }));
                  setStep("day");
                }}
              />
            </div>
          </>,
        )}
        {card(
          "day",
          "¿Qué día?",
          values.day ? shortDate(values.day) : "Agrega una fecha",
          <>
            <QuickDays
              value={values.day}
              onChange={(d) => {
                setValues((v) => ({ ...v, day: d }));
                setStep("hour");
              }}
            />
            <div className="mt-6">
              <Calendar
                value={values.day}
                onChange={(d) => {
                  setValues((v) => ({ ...v, day: d }));
                  setStep("hour");
                }}
              />
            </div>
          </>,
        )}
        {card(
          "hour",
          "¿A qué hora?",
          values.hour ?? "Agrega una hora",
          <HourGrid value={values.hour} onChange={(hr) => setValues((v) => ({ ...v, hour: hr }))} columns="grid-cols-3" />,
        )}
      </div>
      <div className="flex items-center justify-between border-t border-line-soft bg-white px-6 py-4">
        <button type="button" onClick={() => setValues({ where: "", day: null, hour: null })} className="text-base font-semibold underline">
          Limpiar todo
        </button>
        <button
          type="button"
          onClick={() => {
            onClose();
            router.push(searchHref(values));
          }}
          className="press flex h-12 items-center gap-2 rounded-lg bg-brand-gradient px-6 font-semibold text-white"
        >
          <Search className="size-4" strokeWidth={2.6} />
          Buscar
        </button>
      </div>
    </div>
  );
}
