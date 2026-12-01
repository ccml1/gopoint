"use client";

import {
  Award,
  Car,
  ChevronLeft,
  ChevronRight,
  Dribbble,
  Flag,
  Goal,
  LayoutGrid,
  Lightbulb,
  List,
  Map as MapIcon,
  Shirt,
  ShowerHead,
  SlidersHorizontal,
  Sparkles,
  Star,
  Volleyball,
  Warehouse,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ListingCard } from "@/components/site/ListingCard";
import { Modal } from "@/components/ui/Modal";
import { type Amenity, type Court, PHOTOS, amenityLabels, formatSoles } from "@/lib/data";

type Category = {
  id: string;
  label: string;
  Icon: typeof Goal;
  test: (c: Court) => boolean;
};

const categories: Category[] = [
  { id: "todas", label: "Todas", Icon: LayoutGrid, test: () => true },
  { id: "f7", label: "Fútbol 7", Icon: Shirt, test: (c) => c.sport === "Fútbol 7" },
  { id: "f5", label: "Fútbol 5", Icon: Goal, test: (c) => c.sport === "Fútbol 5" },
  { id: "f11", label: "Fútbol 11", Icon: Flag, test: (c) => c.sport === "Fútbol 11" },
  { id: "voley", label: "Vóley", Icon: Volleyball, test: (c) => c.sport === "Vóley" },
  { id: "basquet", label: "Básquet", Icon: Dribbble, test: (c) => c.sport === "Básquet" },
  { id: "noche", label: "Con luz de noche", Icon: Lightbulb, test: (c) => c.amenities.includes("iluminacion") },
  { id: "techadas", label: "Techadas", Icon: Warehouse, test: (c) => c.amenities.includes("techada") },
  { id: "parking", label: "Estacionamiento", Icon: Car, test: (c) => c.amenities.includes("estacionamiento") },
  { id: "duchas", label: "Vestuarios", Icon: ShowerHead, test: (c) => c.amenities.includes("vestuarios") },
  { id: "top", label: "Mejor valoradas", Icon: Award, test: (c) => c.rating >= 4.75 },
  { id: "nuevas", label: "Nuevas", Icon: Sparkles, test: (c) => c.badge === "Nuevo" },
];

type Filters = { min: number; max: number; amenities: Amenity[]; topRated: boolean };
const DEFAULT_FILTERS: Filters = { min: 0, max: 250, amenities: [], topRated: false };
const FILTER_AMENITIES: Amenity[] = ["estacionamiento", "vestuarios", "iluminacion", "techada", "tienda", "academia", "bebidas"];

function applyFilters(list: Court[], f: Filters) {
  return list.filter(
    (c) =>
      c.priceDay >= f.min &&
      c.priceDay <= f.max &&
      f.amenities.every((a) => c.amenities.includes(a)) &&
      (!f.topRated || c.rating >= 4.75),
  );
}

function CategoryBar({ value, onChange, onFilters, active }: { value: string; onChange: (id: string) => void; onFilters: () => void; active: number }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = () => {
    const el = scroller.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  };
  useEffect(update, []);

  const nudge = (dir: 1 | -1) => scroller.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  return (
    <div className="flex items-center gap-4 md:gap-6">
      <div className="relative min-w-0 flex-1">
        {!edges.start && (
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Ver categorías anteriores"
            className="press absolute left-0 top-1/2 z-10 hidden size-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-white shadow-pill md:grid"
          >
            <ChevronLeft className="size-4" strokeWidth={2.6} />
          </button>
        )}
        <div
          ref={scroller}
          onScroll={update}
          role="tablist"
          aria-label="Tipo de cancha"
          className={`no-scrollbar flex gap-8 overflow-x-auto md:gap-10 ${edges.start ? "[mask-image:linear-gradient(90deg,#000_calc(100%-48px),transparent)]" : edges.end ? "[mask-image:linear-gradient(90deg,transparent,#000_48px)]" : "[mask-image:linear-gradient(90deg,transparent,#000_48px,#000_calc(100%-48px),transparent)]"}`}
        >
          {categories.map(({ id, label, Icon }) => {
            const selected = value === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onChange(id)}
                className={`group flex shrink-0 flex-col items-center gap-2 border-b-2 pb-3 pt-1 text-xs font-semibold transition-colors ${
                  selected ? "border-ink text-ink" : "border-transparent text-ink-2 hover:border-line hover:text-ink"
                }`}
              >
                <Icon className="size-6 transition-transform duration-200 group-active:scale-90" strokeWidth={1.6} />
                <span className="whitespace-nowrap">{label}</span>
              </button>
            );
          })}
        </div>
        {!edges.end && (
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Ver más categorías"
            className="press absolute right-0 top-1/2 z-10 hidden size-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-white shadow-pill md:grid"
          >
            <ChevronRight className="size-4" strokeWidth={2.6} />
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={onFilters}
        className="press relative hidden h-12 shrink-0 items-center gap-2 rounded-xl border border-line px-4 text-xs font-semibold hover:border-ink md:flex"
      >
        <SlidersHorizontal className="size-4" strokeWidth={2} />
        Filtros
        {active > 0 && (
          <span className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-ink text-[10px] text-white">{active}</span>
        )}
      </button>
    </div>
  );
}

function FiltersModal({
  open,
  onClose,
  value,
  onApply,
  base,
}: {
  open: boolean;
  onClose: () => void;
  value: Filters;
  onApply: (f: Filters) => void;
  base: Court[];
}) {
  const [draft, setDraft] = useState(value);
  useEffect(() => {
    if (open) setDraft(value);
  }, [open, value]);
  const count = applyFilters(base, draft).length;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Filtros"
      size="lg"
      footer={
        <div className="flex items-center justify-between">
          <button type="button" onClick={() => setDraft(DEFAULT_FILTERS)} className="rounded-lg px-2 py-2 font-semibold underline hover:bg-surface-3">
            Quitar todo
          </button>
          <button
            type="button"
            onClick={() => {
              onApply(draft);
              onClose();
            }}
            className="press h-12 rounded-lg bg-ink px-6 font-semibold text-white hover:bg-black"
          >
            {count === 0 ? "Sin resultados" : `Mostrar ${count} ${count === 1 ? "cancha" : "canchas"}`}
          </button>
        </div>
      }
    >
      <div className="divide-y divide-line-soft px-6">
        <section className="py-8">
          <h3 className="text-[22px] font-semibold">Precio por hora (día)</h3>
          <p className="mt-1 text-sm text-ink-2">Las tarifas de noche suelen ser S/ 10 a S/ 50 más altas.</p>
          <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
            {(["min", "max"] as const).map((k, i) => (
              <label key={k} className={`rounded-xl border border-line px-4 py-2 focus-within:border-ink ${i === 1 ? "col-start-3" : ""}`}>
                <span className="block text-xs text-ink-2">{k === "min" ? "Mínimo" : "Máximo"}</span>
                <span className="flex items-center gap-1 font-semibold">
                  S/
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={500}
                    value={draft[k]}
                    onChange={(e) => setDraft((d) => ({ ...d, [k]: Number(e.target.value) || 0 }))}
                    className="w-full bg-transparent outline-none tabular"
                  />
                </span>
              </label>
            ))}
            <span className="col-start-2 row-start-1 text-ink-2" aria-hidden>
              –
            </span>
          </div>
        </section>
        <section className="py-8">
          <h3 className="text-[22px] font-semibold">Servicios</h3>
          <div className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {FILTER_AMENITIES.map((a) => {
              const checked = draft.amenities.includes(a);
              return (
                <label key={a} className="flex cursor-pointer items-center gap-4">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setDraft((d) => ({
                        ...d,
                        amenities: checked ? d.amenities.filter((x) => x !== a) : [...d.amenities, a],
                      }))
                    }
                    className="size-6 shrink-0 cursor-pointer rounded-md accent-ink"
                  />
                  <span>{amenityLabels[a].replace("5 canchas sintéticas", "Varias canchas")}</span>
                </label>
              );
            })}
          </div>
        </section>
        <section className="flex items-center justify-between gap-6 py-8">
          <div>
            <h3 className="text-[22px] font-semibold">Mejor valoradas</h3>
            <p className="mt-1 text-sm text-ink-2">Canchas con 4.75 estrellas o más.</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={draft.topRated}
            aria-label="Solo mejor valoradas"
            onClick={() => setDraft((d) => ({ ...d, topRated: !d.topRated }))}
            className={`relative h-8 w-12 shrink-0 rounded-full transition-colors ${draft.topRated ? "bg-ink" : "bg-line"}`}
          >
            <span className={`absolute top-1 size-6 rounded-full bg-white shadow transition-transform duration-200 ${draft.topRated ? "translate-x-5" : "translate-x-1"}`} />
          </button>
        </section>
      </div>
    </Modal>
  );
}

function MapView({ list, hovered, onHover }: { list: Court[]; hovered: string | null; onHover: (s: string | null) => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const sel = list.find((c) => c.slug === selected);
  return (
    <div className="relative h-full overflow-hidden rounded-none bg-surface-3 md:rounded-2xl">
      <Image src={PHOTOS.mapa} alt="Mapa de canchas en La Molina (referencial)" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
      {list.map((c) => {
        const active = hovered === c.slug || selected === c.slug;
        return (
          <button
            key={c.slug}
            type="button"
            onMouseEnter={() => onHover(c.slug)}
            onMouseLeave={() => onHover(null)}
            onClick={() => setSelected(c.slug)}
            style={{ left: `${c.pin.x}%`, top: `${c.pin.y}%` }}
            className={`press absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-3 py-1.5 text-sm font-bold shadow-card transition-[transform,background-color,color] duration-200 tabular ${
              active ? "z-10 scale-110 bg-ink text-white" : "bg-white text-ink"
            }`}
          >
            {formatSoles(c.priceDay)}
          </button>
        );
      })}
      {sel && (
        <div className="absolute inset-x-3 bottom-3 z-20 animate-pop overflow-hidden rounded-2xl bg-white shadow-float md:left-auto md:right-4 md:w-[320px]">
          <button type="button" onClick={() => setSelected(null)} aria-label="Cerrar" className="press absolute right-2 top-2 z-10 grid size-8 place-items-center rounded-full bg-white shadow-pill">
            <X className="size-4" strokeWidth={2.4} />
          </button>
          <Link href={`/canchas/${sel.slug}`} className="flex gap-3 p-3">
            <span className="relative size-24 shrink-0 overflow-hidden rounded-xl">
              <Image src={sel.images[0]} alt="" fill sizes="96px" className="object-cover" />
            </span>
            <span className="min-w-0 pr-6 text-sm">
              <span className="block truncate font-semibold">{sel.name}</span>
              <span className="block text-ink-2">{sel.sport} · {sel.district}</span>
              <span className="mt-1 flex items-center gap-1 tabular"><Star className="size-3 fill-ink" strokeWidth={0} />{sel.rating} ({sel.reviews})</span>
              <span className="mt-1 block"><b className="tabular">{formatSoles(sel.priceDay)}</b> hora</span>
            </span>
          </Link>
        </div>
      )}
    </div>
  );
}

export function Explore({ courts, heading }: { courts: Court[]; heading?: string }) {
  const [category, setCategory] = useState("todas");
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [map, setMap] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  const cat = categories.find((c) => c.id === category)!;
  const base = useMemo(() => courts.filter(cat.test), [courts, cat]);
  const list = useMemo(() => applyFilters(base, filters), [base, filters]);
  const activeFilters =
    (filters.min !== DEFAULT_FILTERS.min || filters.max !== DEFAULT_FILTERS.max ? 1 : 0) + filters.amenities.length + (filters.topRated ? 1 : 0);

  return (
    <section id="canchas" className="scroll-mt-24">
      <div className="sticky top-[80px] z-30 bg-white md:top-[80px]">
        <div className="mx-auto max-w-[1760px] px-6 pt-3 lg:px-10 xl:px-20">
          <CategoryBar value={category} onChange={setCategory} onFilters={() => setFiltersOpen(true)} active={activeFilters} />
        </div>
      </div>

      <div className="mx-auto max-w-[1760px] px-6 pb-16 pt-6 lg:px-10 xl:px-20">
        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="text-sm font-semibold">
            {heading ?? `${list.length} ${list.length === 1 ? "cancha disponible" : "canchas disponibles"}`}
          </p>
          <button type="button" onClick={() => setFiltersOpen(true)} className="press flex h-9 items-center gap-2 rounded-full border border-line px-3 text-xs font-semibold md:hidden">
            <SlidersHorizontal className="size-3.5" />
            Filtros{activeFilters ? ` (${activeFilters})` : ""}
          </button>
        </div>

        {list.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-line px-6 py-20 text-center">
            <p className="text-[22px] font-semibold">No hay canchas con esos filtros</p>
            <p className="mt-2 max-w-md text-ink-2">Prueba otro deporte o quita algunos filtros para ver más opciones.</p>
            <button
              type="button"
              onClick={() => {
                setCategory("todas");
                setFilters(DEFAULT_FILTERS);
              }}
              className="press mt-6 h-12 rounded-lg border border-ink px-6 font-semibold hover:bg-surface-2"
            >
              Quitar filtros
            </button>
          </div>
        ) : map ? (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="grid content-start gap-x-6 gap-y-10 sm:grid-cols-2">
              {list.map((c, i) => (
                <div key={c.slug} onMouseEnter={() => setHovered(c.slug)} onMouseLeave={() => setHovered(null)}>
                  <ListingCard court={c} priority={i < 2} />
                </div>
              ))}
            </div>
            <div className="fixed inset-x-0 bottom-16 top-[80px] z-20 lg:sticky lg:top-[168px] lg:z-auto lg:h-[calc(100dvh-196px)]">
              <MapView list={list} hovered={hovered} onHover={setHovered} />
            </div>
          </div>
        ) : (
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {list.map((c, i) => (
              <ListingCard key={c.slug} court={c} priority={i < 4} />
            ))}
          </div>
        )}
      </div>

      <div className="pointer-events-none sticky bottom-20 z-30 flex justify-center pb-2 md:bottom-8">
        <button
          type="button"
          onClick={() => setMap((m) => !m)}
          className="press pointer-events-auto flex h-12 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white shadow-float transition-transform hover:scale-[1.04]"
        >
          {map ? "Mostrar lista" : "Mostrar mapa"}
          {map ? <List className="size-4" /> : <MapIcon className="size-4" />}
        </button>
      </div>

      <FiltersModal open={filtersOpen} onClose={() => setFiltersOpen(false)} value={filters} onApply={setFilters} base={base} />
    </section>
  );
}
