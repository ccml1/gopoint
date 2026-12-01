"use client";

import { BadgeCheck, MapPin } from "lucide-react";
import { useState } from "react";
import { panel } from "@/components/socio/ui";
import { user } from "@/lib/data";

const negocios = [
  { name: "Cancha 1", address: "Av. Lima 123, La Molina", sport: "Fútbol" },
  { name: "Cancha 2", address: "Jirón Cusco 1314, Callao", sport: "Vóley" },
  { name: "Cancha 3", address: "Abraham Valdelomar 111, Santa Anita", sport: "Fútbol" },
];

function Toggle({ label, initial }: { label: string; initial: boolean }) {
  const [on, setOn] = useState(initial);
  return (
    <div className="flex items-center justify-between gap-6 py-4">
      <span>{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => setOn((v) => !v)}
        className={`relative h-8 w-12 shrink-0 rounded-full transition-colors duration-200 ${on ? "bg-ink" : "bg-line"}`}
      >
        <span className={`absolute top-1 size-6 rounded-full bg-white shadow transition-transform duration-200 ease-[var(--ease-out-expo)] ${on ? "translate-x-5" : "translate-x-1"}`} />
      </button>
    </div>
  );
}

const field = "h-14 w-full rounded-xl border border-ink-3 bg-white px-3 outline-none focus:border-ink";

export default function PerfilSocio() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="grid gap-12 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-16 [&>*]:min-w-0">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="flex flex-col items-center rounded-3xl p-6 text-center shadow-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={user.avatar} alt="" width={96} height={96} className="size-24 rounded-full object-cover" />
          <h1 className="mt-3 text-[26px] font-bold">{user.fullName}</h1>
          <p className="text-sm text-ink-2">Socio · #AQ-59498</p>
          <p className="mt-3 flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            <BadgeCheck className="size-3.5" /> Socio verificado
          </p>
        </div>
        <dl className="mt-6 space-y-4 px-2 text-sm">
          <div><dt className="font-semibold">Correo electrónico</dt><dd className="text-ink-2">dvdslz123@gmail.com</dd></div>
          <div><dt className="font-semibold">Número de contacto</dt><dd className="text-ink-2 tabular">+51 987 654 321</dd></div>
        </dl>
      </aside>

      <div className="divide-y divide-line">
        <section className="pb-10">
          <h2 className="text-[22px] font-semibold">Información del negocio</h2>
          <ul className={`${panel} mt-4 divide-y divide-line-soft`}>
            {negocios.map((n) => (
              <li key={n.name} className="flex items-center gap-4 px-5 py-4">
                <MapPin className="size-5 shrink-0 text-ink-2" strokeWidth={1.75} />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{n.name}</span>
                  <span className="block truncate text-sm text-ink-2">{n.address}</span>
                </span>
                <span className="rounded-full border border-line px-3 py-1 text-xs font-medium">{n.sport}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-10 py-10 md:grid-cols-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSaved(true);
            }}
          >
            <h2 className="text-[22px] font-semibold">Seguridad y acceso</h2>
            <div className="mt-4 space-y-3">
              <input type="password" aria-label="Contraseña actual" placeholder="Contraseña actual" autoComplete="current-password" className={field} />
              <input type="password" aria-label="Contraseña nueva" placeholder="Contraseña nueva" autoComplete="new-password" className={field} />
              <input type="password" aria-label="Confirmar contraseña" placeholder="Confirmar contraseña" autoComplete="new-password" className={field} />
            </div>
            <button type="submit" className="press mt-4 h-12 rounded-lg bg-ink px-6 font-semibold text-white hover:bg-black">
              Cambiar contraseña
            </button>
            {saved && (
              <p role="status" className="mt-3 text-sm font-medium text-brand">
                Contraseña actualizada.
              </p>
            )}
          </form>
          <div>
            <h2 className="text-[22px] font-semibold">Notificaciones</h2>
            <div className="mt-2 divide-y divide-line-soft">
              <Toggle label="Correo electrónico" initial />
              <Toggle label="Llamadas" initial={false} />
              <Toggle label="SMS" initial />
              <Toggle label="Publicidad y promociones" initial />
            </div>
          </div>
        </section>

        <section className="grid gap-10 py-10 md:grid-cols-2">
          <div>
            <h2 className="text-[22px] font-semibold">Preferencias de cuenta</h2>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-sm font-semibold">Idioma</span>
              <select className={field} defaultValue="Español"><option>Español</option><option>English</option></select>
            </label>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-sm font-semibold">Moneda</span>
              <select className={field} defaultValue="PEN"><option value="PEN">Sol peruano (PEN)</option><option value="USD">Dólar (USD)</option></select>
            </label>
          </div>
          <div>
            <h2 className="text-[22px] font-semibold">Cuentas vinculadas</h2>
            <div className="mt-4 space-y-3">
              {[
                { n: "Facebook", src: "/figma/auth/9c553.svg", on: false },
                { n: "Google", src: "/figma/auth/5703d.svg", on: true },
              ].map((s) => (
                <div key={s.n} className="flex items-center gap-3 rounded-xl border border-line px-4 py-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt="" width={20} height={20} className="invert" />
                  <span className="flex-1 font-medium">{s.n}</span>
                  <button type="button" className="text-sm font-semibold underline">{s.on ? "Desconectar" : "Conectar"}</button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
