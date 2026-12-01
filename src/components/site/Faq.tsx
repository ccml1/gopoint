"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export type FaqItem = { q: string; a: string };

export const playerFaqs: FaqItem[] = [
  {
    q: "¿Qué es GoPoint y cómo funciona?",
    a: "GoPoint reúne canchas deportivas de Lima en un solo lugar. Buscas por distrito, día y hora, comparas fotos, precios y reseñas, y reservas pagando en línea.",
  },
  {
    q: "¿Cómo reservo una cancha?",
    a: "Elige una cancha, selecciona el día y la hora en la tarjeta de reserva y confirma el pago. Recibirás el código de tu reserva al instante.",
  },
  {
    q: "¿Es seguro pagar a través de GoPoint?",
    a: "Sí. Puedes pagar con tarjeta, Yape o Plin, y verás el total con la comisión de servicio antes de confirmar.",
  },
  {
    q: "¿Puedo cancelar o cambiar mi reserva?",
    a: "Desde Mis reservas puedes cancelar o cambiar el horario. La mayoría de canchas permite cancelar gratis hasta 24 horas antes.",
  },
  {
    q: "¿Cómo obtengo un reembolso si hay un problema?",
    a: "Escríbenos desde el Centro de ayuda con el código de tu reserva y revisaremos tu caso con la cancha.",
  },
];

/** Acordeón de preguntas frecuentes; el panel se despliega con grid-template-rows (sin animar altura). */
export function Faq({ items = playerFaqs }: { items?: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line-soft border-y border-line-soft">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold transition-colors hover:text-brand"
              >
                {f.q}
                <ChevronDown className={`size-5 shrink-0 transition-transform duration-300 ease-[var(--ease-out-expo)] ${isOpen ? "rotate-180" : ""}`} strokeWidth={2} />
              </button>
            </h3>
            <div
              id={`faq-${i}`}
              role="region"
              className={`grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out-expo)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <p className="overflow-hidden text-ink-2">
                <span className="block max-w-[65ch] pb-6">{f.a}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
