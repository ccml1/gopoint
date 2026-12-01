"use client";

import {
  Car,
  ChevronRight,
  Coffee,
  GraduationCap,
  LayoutGrid,
  Lightbulb,
  Share,
  ShoppingBag,
  ShowerHead,
  Trophy,
  Warehouse,
} from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { type Amenity, amenityLabels } from "@/lib/data";

export const amenityIcons: Record<Amenity, typeof Car> = {
  canchas: LayoutGrid,
  estacionamiento: Car,
  vestuarios: ShowerHead,
  iluminacion: Lightbulb,
  torneos: Trophy,
  tienda: ShoppingBag,
  academia: GraduationCap,
  techada: Warehouse,
  bebidas: Coffee,
};

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title, url: location.href });
      else {
        await navigator.clipboard.writeText(location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      /* cancelado */
    }
  };
  return (
    <button type="button" onClick={share} className="press flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold hover:bg-surface-3">
      <Share className="size-4" strokeWidth={2} />
      <span className="underline" aria-live="polite">
        {copied ? "Enlace copiado" : "Compartir"}
      </span>
    </button>
  );
}

export function Amenities({ items }: { items: Amenity[] }) {
  const [open, setOpen] = useState(false);
  const list = (arr: Amenity[]) =>
    arr.map((a) => {
      const Icon = amenityIcons[a];
      return (
        <li key={a} className="flex items-center gap-4 py-2.5">
          <Icon className="size-6 shrink-0" strokeWidth={1.6} />
          <span>{amenityLabels[a]}</span>
        </li>
      );
    });
  return (
    <>
      <ul className="mt-4 grid sm:grid-cols-2 sm:gap-x-8">{list(items.slice(0, 6))}</ul>
      {items.length > 6 && (
        <button type="button" onClick={() => setOpen(true)} className="press mt-6 h-12 rounded-lg border border-ink px-6 font-semibold hover:bg-surface-2">
          Mostrar los {items.length} servicios
        </button>
      )}
      <Modal open={open} onClose={() => setOpen(false)} title="Lo que ofrece este lugar">
        <ul className="divide-y divide-line-soft px-6 py-2">{list(items)}</ul>
      </Modal>
    </>
  );
}

export function ReadMore({ text, title }: { text: string; title: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <p className="line-clamp-4 max-w-[65ch] leading-relaxed">{text}</p>
      <button type="button" onClick={() => setOpen(true)} className="mt-4 flex items-center gap-1 font-semibold underline">
        Mostrar más <ChevronRight className="size-4" strokeWidth={2.4} />
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title={title}>
        <div className="px-6 py-6">
          <p className="leading-relaxed">{text}</p>
          <h3 className="mt-8 text-lg font-semibold">Cómo llegar</h3>
          <p className="mt-2 text-ink-2">Hay estacionamiento en la entrada principal. Si vienes en transporte público, el paradero más cercano está a dos cuadras.</p>
        </div>
      </Modal>
    </>
  );
}
