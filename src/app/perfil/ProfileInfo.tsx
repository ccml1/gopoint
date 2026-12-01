"use client";

import { useState } from "react";

type Row = { id: string; label: string; value: string; empty?: string; type?: string; options?: string[] };

const initial: Row[] = [
  { id: "nombre", label: "Nombre", value: "Anthony" },
  { id: "apellidos", label: "Apellidos", value: "", empty: "Agrega tus apellidos" },
  { id: "genero", label: "Género", value: "Masculino", options: ["Masculino", "Femenino", "Prefiero no decirlo"] },
  { id: "telefono", label: "Número de teléfono", value: "", empty: "Agrega un número para que la cancha pueda contactarte", type: "tel" },
  { id: "correo", label: "Correo electrónico", value: "anthony12@gmail.com", type: "email" },
  { id: "departamento", label: "Departamento", value: "Lima", options: ["Lima", "Arequipa", "Cusco", "La Libertad"] },
  { id: "distrito", label: "Distrito", value: "La Molina" },
];

/** Datos personales con edición en línea, una fila a la vez (patrón de ajustes de cuenta). */
export function ProfileInfo() {
  const [rows, setRows] = useState(initial);
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  const save = (id: string) => {
    setRows((r) => r.map((x) => (x.id === id ? { ...x, value: draft.trim() } : x)));
    setEditing(null);
  };

  return (
    <ul className="divide-y divide-line">
      {rows.map((r) => {
        const isEditing = editing === r.id;
        const disabled = editing !== null && !isEditing;
        return (
          <li key={r.id} className={`py-6 transition-opacity ${disabled ? "opacity-40" : ""}`}>
            <div className="flex items-start justify-between gap-6">
              <div className="min-w-0">
                <p className="font-medium">{r.label}</p>
                {!isEditing && <p className={`mt-1 text-sm ${r.value ? "text-ink-2" : "text-ink-3"}`}>{r.value || r.empty || "No proporcionado"}</p>}
              </div>
              <button
                type="button"
                disabled={disabled}
                onClick={() => {
                  if (isEditing) return setEditing(null);
                  setDraft(r.value);
                  setEditing(r.id);
                }}
                className="shrink-0 font-semibold underline disabled:cursor-not-allowed"
              >
                {isEditing ? "Cancelar" : r.value ? "Editar" : "Agregar"}
              </button>
            </div>
            {isEditing && (
              <form
                className="mt-4 animate-fade"
                onSubmit={(e) => {
                  e.preventDefault();
                  save(r.id);
                }}
              >
                {r.options ? (
                  <select value={draft} onChange={(e) => setDraft(e.target.value)} className="h-14 w-full rounded-xl border border-ink-3 bg-white px-3 outline-none focus:border-ink" aria-label={r.label}>
                    {r.options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    autoFocus
                    type={r.type ?? "text"}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    aria-label={r.label}
                    className="h-14 w-full rounded-xl border border-ink-3 px-3 outline-none focus:border-ink"
                  />
                )}
                <button type="submit" className="press mt-4 h-12 rounded-lg bg-ink px-6 font-semibold text-white hover:bg-black">
                  Guardar
                </button>
              </form>
            )}
          </li>
        );
      })}
    </ul>
  );
}
