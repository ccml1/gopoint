"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { PageTitle, StatusBadge, panel } from "@/components/socio/ui";

const summary = [
  { label: "Efectivo", value: "S/ 300" },
  { label: "Yape / Plin", value: "S/ 550" },
  { label: "Tarjetas", value: "S/ 250" },
];
const pagos = [
  { id: "GP-114", fecha: "03/04/2025", cancha: "Cancha 1", cliente: "Anthony Rodríguez", monto: "S/ 100", estado: "Pago completo" },
  { id: "GP-113", fecha: "03/04/2025", cancha: "Cancha 2", cliente: "Manuel Prado", monto: "S/ 60", estado: "Pendiente" },
  { id: "GP-112", fecha: "03/04/2025", cancha: "Cancha 3", cliente: "Alfredo Salas", monto: "S/ 80", estado: "Cancelado" },
  { id: "GP-111", fecha: "03/04/2025", cancha: "Cancha 1", cliente: "Marcelo Valdez", monto: "S/ 100", estado: "Pago completo" },
];
const filters = ["Todos", "Pago completo", "Pendiente", "Cancelado"];

export default function Pagos() {
  const [f, setF] = useState("Todos");
  const [q, setQ] = useState("");
  const rows = pagos.filter((p) => (f === "Todos" || p.estado === f) && (p.cliente + p.id).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageTitle title="Pagos" subtitle="Total cobrado este mes: S/ 1,100" />
      <dl className="mt-8 grid gap-4 sm:grid-cols-3">
        {summary.map((s) => (
          <div key={s.label} className={`${panel} p-5`}>
            <dt className="text-sm text-ink-2">{s.label}</dt>
            <dd className="mt-2 text-[28px] font-bold tabular">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-[22px] font-semibold">Pagos realizados</h2>
        <label className="flex h-11 w-full items-center gap-2 rounded-full border border-line px-4 focus-within:border-ink sm:w-72">
          <Search className="size-4" strokeWidth={2.4} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar cliente o código" className="w-full bg-transparent text-sm outline-none" />
        </label>
      </div>
      <div role="tablist" aria-label="Estado del pago" className="mt-4 flex gap-2 overflow-x-auto no-scrollbar">
        {filters.map((x) => (
          <button key={x} type="button" role="tab" aria-selected={f === x} onClick={() => setF(x)} className={`press h-9 shrink-0 rounded-full border px-4 text-sm font-semibold ${f === x ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}>
            {x}
          </button>
        ))}
      </div>

      <div className={`${panel} mt-5 overflow-x-auto`}>
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-line text-ink-2">
            <tr>
              {["Código", "Fecha", "Cancha", "Cliente", "Monto", "Estado", ""].map((h) => (
                <th key={h} className="px-5 py-3 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line-soft">
            {rows.map((p) => (
              <tr key={p.id} className="transition-colors hover:bg-surface-2">
                <td className="px-5 py-4 font-semibold tabular">{p.id}</td>
                <td className="px-5 py-4 tabular">{p.fecha}</td>
                <td className="px-5 py-4">{p.cancha}</td>
                <td className="px-5 py-4">{p.cliente}</td>
                <td className="px-5 py-4 font-semibold tabular">{p.monto}</td>
                <td className="px-5 py-4"><StatusBadge status={p.estado} /></td>
                <td className="px-5 py-4 text-right"><button type="button" className="font-semibold underline">Ver detalle</button></td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-10 text-center text-ink-2">No hay pagos con ese filtro.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
