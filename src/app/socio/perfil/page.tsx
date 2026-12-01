"use client";

import { useState } from "react";
import { IconChevron } from "@/components/socio/icons";

const negocios = [
  { name: "Cancha 1", address: "Av. Lima 123. La Molina", sport: "Futbol" },
  { name: "Cancha 2", address: "Jiron Cusco 1314. Callao", sport: "Voley" },
  { name: "Cancha 3", address: "Abraham Valdelomar 111. Santa Anita", sport: "Futbol" },
];

function Toggle({ label, initial }: { label: string; initial: boolean }) {
  const [on, setOn] = useState(initial);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => setOn((v) => !v)}
      className={`relative h-[30px] w-[54px] shrink-0 rounded-full transition-colors duration-200 ${on ? "bg-brand-btn" : "bg-[#ece6f0]"}`}
    >
      <span
        className={`absolute top-[4px] size-[22px] rounded-full bg-white shadow transition-transform duration-200 ease-[var(--ease-out-expo)] ${
          on ? "translate-x-[28px]" : "translate-x-[4px] bg-[#f6f0f6]"
        }`}
      />
    </button>
  );
}

const pill =
  "h-[38px] w-full rounded-full bg-[#a5a5a5] px-[10px] text-[14px] text-white outline-none placeholder:text-white/90 focus:shadow-[0_0_0_3px_rgba(22,116,3,0.25)] sm:w-[248px]";
const select =
  "h-[38px] w-full appearance-none rounded-[6px] border border-[#cfcfcf] bg-white pl-[16px] text-[14px] outline-none focus:border-brand sm:w-[248px]";
const h2 = "text-[22px] font-semibold text-brand sm:text-[24px]";

export default function PerfilSocioPage() {
  return (
    <div className="grid lg:min-h-[776px] lg:grid-cols-[274px_1fr]">
      {/* Columna izquierda */}
      <section className="flex flex-col pb-8 lg:border-r lg:border-[#bdbdbd] lg:pb-0 lg:pl-[28px] lg:pr-[20px] lg:pt-[20px]">
        <h1 className="text-center text-[32px] font-semibold text-brand sm:text-[40px]">Perfil</h1>
        <div className="mx-auto mt-[22px] grid size-[66px] place-items-center rounded-full bg-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/home/95e86.png" alt="" width={70} height={70} className="size-[70px] rounded-full object-cover" />
        </div>
        <p className="mt-[8px] text-center text-[14px] text-placeholder">#AQ-59498</p>
        <dl className="mt-[30px] space-y-[24px] text-[16px] leading-[20px]">
          <div><dt className="font-bold">Nombre completo</dt><dd className="mt-[4px]">Anthony Rodriguez Salazar</dd></div>
          <div><dt className="font-bold">Correo Electronico</dt><dd className="mt-[4px]">dvdslz123@gmail.com</dd></div>
          <div><dt className="font-bold">Numero de contacto</dt><dd className="tabular mt-[4px]">+51 987654321</dd></div>
        </dl>
        <button
          type="button"
          className="mx-auto mt-[62px] h-[42px] w-[134px] rounded-[8px] border border-black bg-white text-[16px] shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-colors hover:bg-grey-1"
        >
          Editar perfil
        </button>
      </section>

      <div className="grid border-t border-[#bdbdbd] lg:grid-rows-[270px_260px_1fr] lg:border-t-0">
        {/* Información del negocio */}
        <section className="py-6 lg:border-b lg:border-[#bdbdbd] lg:py-0 lg:pl-[24px] lg:pt-[22px]">
          <h2 className={h2}>Información del negocio</h2>
          <ul className="mt-[22px] max-w-[540px] space-y-[12px] text-[16px] leading-[20px] lg:border-r-0">
            {negocios.map((n) => (
              <li key={n.name} className="grid grid-cols-[1fr_120px] items-center">
                <span className="border-r border-[#bdbdbd] pr-4">
                  {n.name}
                  <br />
                  {n.address}
                </span>
                <span className="pl-[36px]">{n.sport}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Seguridad / Notificaciones */}
        <section className="grid gap-8 border-t border-[#bdbdbd] py-6 sm:grid-cols-[410px_1fr] lg:border-b lg:border-t-0 lg:py-0 lg:pl-[24px] lg:pt-[18px]">
          <form className="space-y-[12px]" onSubmit={(e) => e.preventDefault()}>
            <h2 className={`${h2} mb-[14px]`}>Seguridad y acceso</h2>
            <input type="password" placeholder="Contraseña actual" aria-label="Contraseña actual" className={pill} />
            <input type="password" placeholder="Contraseña nueva" aria-label="Contraseña nueva" className={pill} />
            <input type="password" placeholder="Confirmar contraseña" aria-label="Confirmar contraseña" className={pill} />
            <button type="submit" className="h-[40px] w-full rounded-full bg-brand text-[14px] text-white transition-[filter] hover:brightness-110 sm:w-[248px]">
              Cambiar contraseña
            </button>
          </form>
          <div>
            <h2 className={h2}>Notificaciones</h2>
            <ul className="mt-[12px] space-y-[18px] text-[16px]">
              {[
                { l: "Email", on: true },
                { l: "Llamadas", on: false },
                { l: "SMS", on: true },
              ].map((t) => (
                <li key={t.l} className="grid grid-cols-[138px_auto] items-center">
                  <span className="pl-[2px]">{t.l}</span>
                  <Toggle label={t.l} initial={t.on} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Preferencias / Cuentas vinculadas */}
        <section className="grid gap-8 border-t border-[#bdbdbd] py-6 sm:grid-cols-[390px_1fr] lg:border-t-0 lg:py-0 lg:pl-[24px] lg:pt-[20px]">
          <div>
            <h2 className={h2}>Preferencias de cuenta</h2>
            <label htmlFor="idioma" className="mt-[6px] block text-[16px]">Idioma</label>
            <div className="relative mt-[6px] sm:w-[248px]">
              <select id="idioma" className={select}><option>Español</option><option>English</option></select>
              <IconChevron size={16} className="pointer-events-none absolute right-[12px] top-1/2 -translate-y-1/2" />
            </div>
            <label htmlFor="moneda" className="mt-[10px] block text-[16px]">Tipo de moneda</label>
            <div className="relative mt-[6px] sm:w-[248px]">
              <select id="moneda" className={select}><option>PEN</option><option>USD</option></select>
              <IconChevron size={16} className="pointer-events-none absolute right-[12px] top-1/2 -translate-y-1/2" />
            </div>
            <div className="mt-[16px] flex items-center gap-[60px] text-[16px]">
              <span>Publicidad/Promociones</span>
              <Toggle label="Publicidad/Promociones" initial />
            </div>
          </div>
          <div>
            <h2 className={`${h2} text-center sm:mr-[110px]`}>Cuentas vinculadas</h2>
            <div className="mt-[34px] flex flex-wrap gap-[24px] sm:-ml-[24px]">
              {[
                { n: "Facebook", src: "/figma/auth/9c553.svg" },
                { n: "Google", src: "/figma/auth/5703d.svg" },
              ].map((s) => (
                <button
                  key={s.n}
                  type="button"
                  className="flex h-[58px] w-[238px] items-center justify-center gap-[10px] rounded-[4px] border border-[#9a9a9a] text-[12px] text-[#7a7a7a] transition-colors hover:bg-grey-1"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.src} alt="" width={22} height={22} className="opacity-60 invert" />
                  {s.n}
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
