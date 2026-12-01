"use client";

import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useState } from "react";
import { PageTitle } from "@/components/socio/ui";
import { buttonClass } from "@/components/ui/Button";

const hours = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00"];
const canchas = ["Cancha 1", "Cancha 2", "Cancha 3"];
type Slot = { who: string; time: string; status: "Confirmado" | "Pendiente" | "Cancelado" };
const bookings: Record<string, Slot> = {
  "0-0": { who: "Anthony Rodríguez", time: "08:00 – 09:00", status: "Confirmado" },
  "1-0": { who: "Anthony Rodríguez", time: "09:00 – 10:00", status: "Confirmado" },
  "2-1": { who: "Felipe Cáceres", time: "10:00 – 11:00", status: "Pendiente" },
  "3-1": { who: "Felipe Cáceres", time: "11:00 – 12:00", status: "Pendiente" },
  "4-2": { who: "Bryan Angulo", time: "12:00 – 13:00", status: "Cancelado" },
};
const tone = {
  Confirmado: "bg-brand-50 border-brand/30 text-brand-700",
  Pendiente: "bg-warning-50 border-warning/30 text-warning",
  Cancelado: "bg-danger-50 border-danger/30 text-danger line-through decoration-1",
};

export default function SocioReservas() {
  const [filter, setFilter] = useState("Todas");
  const [day, setDay] = useState(3);
  const cols = filter === "Todas" ? canchas : [filter];
  return (
    <>
      <PageTitle
        title="Reservas"
        subtitle="Calendario del día por cancha."
        action={
          <button type="button" className={buttonClass("dark", "md")}>
            <Plus className="size-4" strokeWidth={2.6} /> Nueva reserva
          </button>
        }
      />

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Día anterior" onClick={() => setDay((d) => Math.max(1, d - 1))} className="press grid size-9 place-items-center rounded-full border border-line hover:border-ink">
            <ChevronLeft className="size-4" strokeWidth={2.4} />
          </button>
          <p className="min-w-44 text-center font-semibold">Jueves {day} de abril</p>
          <button type="button" aria-label="Día siguiente" onClick={() => setDay((d) => Math.min(30, d + 1))} className="press grid size-9 place-items-center rounded-full border border-line hover:border-ink">
            <ChevronRight className="size-4" strokeWidth={2.4} />
          </button>
        </div>
        <div role="tablist" aria-label="Filtrar por cancha" className="flex gap-2 overflow-x-auto no-scrollbar">
          {["Todas", ...canchas].map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className={`press h-9 shrink-0 rounded-full border px-4 text-sm font-semibold ${filter === c ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line bg-surface-2 text-sm">
              <th className="w-24 px-4 py-3 font-semibold">Hora</th>
              {cols.map((c) => (
                <th key={c} className="border-l border-line px-4 py-3 font-semibold">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {hours.map((h, r) => (
              <tr key={h} className="border-b border-line-soft last:border-0">
                <td className="px-4 py-3 align-top text-sm font-semibold tabular text-ink-2">{h}</td>
                {cols.map((c) => {
                  const slot = bookings[`${r}-${canchas.indexOf(c)}`];
                  return (
                    <td key={c} className="h-20 border-l border-line-soft p-1.5 align-top">
                      {slot ? (
                        <button type="button" className={`press h-full w-full rounded-xl border p-2.5 text-left transition-[filter] hover:brightness-95 ${tone[slot.status]}`}>
                          <span className="block text-sm font-semibold">{slot.who}</span>
                          <span className="block text-xs opacity-80 tabular">{slot.time} · {slot.status}</span>
                        </button>
                      ) : (
                        <button type="button" aria-label={`Reservar ${c} a las ${h}`} className="group grid h-full w-full place-items-center rounded-xl text-ink-3 transition-colors hover:bg-surface-2">
                          <Plus className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                        </button>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 flex flex-wrap gap-4 text-sm text-ink-2">
        {(["Confirmado", "Pendiente", "Cancelado"] as const).map((s) => (
          <span key={s} className="flex items-center gap-2"><span className={`size-3 rounded border ${tone[s]}`} />{s}</span>
        ))}
      </p>
    </>
  );
}
