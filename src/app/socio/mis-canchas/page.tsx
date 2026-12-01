"use client";

import { MapPin, Pencil, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { PageTitle, StatusBadge } from "@/components/socio/ui";
import { buttonClass } from "@/components/ui/Button";
import { PHOTOS } from "@/lib/data";

const initial = [
  { id: 1, name: "Cancha 1", address: "Av. Lima 123, La Molina", price: "S/ 80 – S/ 100 por hora", services: ["Sintético", "Iluminación", "Tienda"], active: true, img: PHOTOS.noche },
  { id: 2, name: "Cancha 2", address: "Jirón Cusco 1314, Callao", price: "S/ 60 por hora", services: ["Sintético", "Baño"], active: false, img: PHOTOS.atardecer },
  { id: 3, name: "Cancha 3", address: "Abraham Valdelomar 111, Santa Anita", price: "S/ 100 – S/ 150 por hora", services: ["Sintético", "Iluminación", "Tienda", "Duchas", "Baño", "Cubierta", "Tribuna"], active: true, img: PHOTOS.cerros },
];

export default function MisCanchas() {
  const [list, setList] = useState(initial);
  return (
    <>
      <PageTitle
        title="Mis canchas"
        subtitle={`${list.filter((c) => c.active).length} de ${list.length} canchas reciben reservas.`}
        action={
          <button type="button" className={buttonClass("dark", "md")}>
            <Plus className="size-4" strokeWidth={2.6} /> Agregar cancha
          </button>
        }
      />
      <ul className="mt-8 space-y-4">
        {list.map((c) => (
          <li key={c.id} className="flex flex-col gap-5 rounded-2xl border border-line p-4 sm:flex-row sm:items-center">
            <div className={`relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl sm:w-40 ${c.active ? "" : "grayscale"}`}>
              <Image src={c.img} alt="" fill sizes="160px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-semibold">{c.name}</h2>
                <StatusBadge status={c.active ? "Activa" : "Pausada"} />
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-2"><MapPin className="size-4" />{c.address}</p>
              <p className="mt-1 font-semibold tabular">{c.price}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {c.services.map((s) => (
                  <li key={s} className="rounded-full border border-line px-3 py-1 text-xs font-medium">{s}</li>
                ))}
              </ul>
            </div>
            <div className="flex gap-2 sm:flex-col">
              <button type="button" className={buttonClass("outline", "sm", "flex-1 sm:w-36")}>
                <Pencil className="size-3.5" /> Editar
              </button>
              <button
                type="button"
                onClick={() => setList((l) => l.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x)))}
                className={buttonClass(c.active ? "danger" : "primary", "sm", "flex-1 sm:w-36")}
              >
                {c.active ? "Pausar" : "Activar"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
