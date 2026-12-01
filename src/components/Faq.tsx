"use client";

import { useState } from "react";

// Preguntas copiadas del prototipo. Las respuestas no existen en Figma: son texto de prueba breve.
export type FaqItem = { q: string; a: string };

const faqs: FaqItem[] = [
  {
    q: "¿Que es y como funciona GoPoint?",
    a: "GoPoint es una plataforma para reservar canchas deportivas cerca de ti: eliges la ubicación, el día y la hora, y confirmas tu reserva en segundos.",
  },
  {
    q: "¿Como es el proceso para poder reservar una cancha?",
    a: "Busca por ubicación, día y hora, entra a la cancha que te guste, elige el horario disponible y paga desde la misma página.",
  },
  {
    q: "¿Es seguro pagar a través de GoPoint?",
    a: "Sí. Los pagos se procesan con tarjeta, Yape o Plin y recibes un resumen de compra apenas se confirma tu reserva.",
  },
  {
    q: "¿Puedo cancelar o modificar mi reserva?",
    a: "Puedes cancelar o cambiar el horario desde Mis reservas, según las condiciones de cada cancha.",
  },
  {
    q: "¿Como puedo obtener un reembolso si hay problemas con la reserva?",
    a: "Escríbenos desde el Centro de ayuda con el código de tu reserva y revisaremos tu caso con la cancha.",
  },
  {
    q: "¿Como puedo reportar un problema con una reserva ?",
    a: "Desde Mis reservas, abre la reserva y usa la opción de soporte, o contáctanos por WhatsApp.",
  },
];

export function Faq({
  items = faqs,
  compact = false,
  className = "lg:w-[743px]",
}: {
  items?: FaqItem[];
  compact?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className={`w-full border border-grey-1 bg-white shadow-card lg:shrink-0 ${className}`}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={i > 0 ? "border-t border-[#d2d2d2]" : ""}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}-${f.q.length}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-center justify-between gap-6 pl-[26px] pr-[14px] text-left transition-colors hover:bg-[#f7f7f7] ${compact ? "py-[18px] lg:min-h-[66px] lg:py-0" : "py-[22px] lg:min-h-[82px]"}`}
              >
                <span className={`font-semibold leading-[24px] text-brand ${compact ? "text-[16px] font-medium sm:text-[18px]" : "text-[17px] sm:text-[20px]"}`}>{f.q}</span>
                <span className="grid size-[25px] shrink-0 place-items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/figma/home/0208d.png"
                    alt=""
                    width={21}
                    height={25}
                    className={`h-[25px] w-[21px] -scale-y-100 transition-transform duration-300 ease-[var(--ease-out-expo)] ${
                      isOpen ? "-rotate-90" : "rotate-90"
                    }`}
                  />
                </span>
              </button>
            </h3>
            <div
              id={`faq-${i}-${f.q.length}`}
              role="region"
              className={`grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out-expo)] ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <p className="overflow-hidden pl-[26px] pr-[60px] text-[16px] font-medium leading-[22px] text-ink-muted">
                <span className="block pb-[22px]">{f.a}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
