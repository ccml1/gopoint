"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const fields = [
  { key: "ubicacion", label: "Ubicación", home: "¿Donde desea jugar?", panel: "¿Donde desea jugar?" },
  { key: "dia", label: "Dia", home: "¿Que dia deseas jugar?", panel: "¿Que dia desea jugar?" },
  { key: "hora", label: "Hora", home: "¿Que hora desea jugar?", panel: "¿Que hora desea jugar?" },
] as const;

export type SearchField = (typeof fields)[number]["key"];

/** Barra de búsqueda en reposo (Página principal). Cada campo abre su panel. */
export function SearchPill() {
  return (
    <div
      role="search"
      className="mx-auto flex h-auto w-full max-w-[872px] flex-col rounded-[29px] border border-[#cfcece] bg-white shadow-[0_4px_4px_rgba(0,0,0,0.25)] sm:h-[58px] sm:flex-row sm:items-center"
    >
      {fields.map((f, i) => (
        <div key={f.key} className="flex flex-1 items-center sm:h-full">
          {i > 0 && <span aria-hidden className="hidden h-[30px] w-px bg-line sm:block" />}
          <Link
            href={`/buscar/${f.key}`}
            className={`group flex h-full min-h-[52px] flex-1 flex-col justify-center rounded-[29px] px-[22px] transition-colors hover:bg-grey-1/70 sm:px-[18px] ${
              i === 0 ? "sm:pl-[19px]" : ""
            }`}
          >
            <span className="text-[16px] font-semibold leading-[19px] text-brand">{f.label}</span>
            <span className={`text-[14px] font-semibold leading-[18px] text-placeholder ${i === 0 ? "sm:pl-2" : "sm:pl-[6px]"}`}>
              {f.home}
            </span>
          </Link>
        </div>
      ))}
      <Link
        href="/buscar/ubicacion"
        aria-label="Buscar canchas"
        className="m-2 grid h-[44px] place-items-center rounded-full transition-transform hover:scale-105 active:scale-95 sm:mr-[15px] sm:size-[44px]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/figma/home/d7e5e.svg" alt="" width={35} height={39} />
      </Link>
    </div>
  );
}

const recent = ["La Molina, Lima", "Santiago de Surco, Lima", "Ate Vitarte, Lima", "San Isidro, Lima"];
const weekdays = ["Lun.", "Mar.", "Mie.", "Jue.", "Vie.", "Sab.", "Dom."];
const hours = ["08 : 00 a.m.", "09 : 00 a.m.", "10 : 00 a.m.", "11 : 00 a.m."];

/** Barra de búsqueda activa (pantallas "Busqueda de ubicacion / Dia / Hora"). */
export function SearchPanel({ active }: { active: SearchField }) {
  const router = useRouter();
  const [day, setDay] = useState<number | null>(null);
  const [hour, setHour] = useState<string | null>(null);

  const segment = (key: SearchField) => {
    const isActive = key === active;
    return `relative flex flex-col justify-center rounded-[32px] text-left transition-[background-color,box-shadow] duration-200 ${
      isActive ? "z-10 bg-white shadow-[0_4px_2px_rgba(0,0,0,0.25)]" : "hover:bg-[#dfdfdf]"
    }`;
  };

  return (
    <div className="relative mx-auto w-full max-w-[874px]">
      <div
        role="search"
        className="flex flex-col gap-1 rounded-[32px] bg-grey-1 p-1 sm:h-[58px] sm:flex-row sm:items-center sm:gap-0 sm:p-0"
      >
        <Link href="/buscar/ubicacion" className={`${segment("ubicacion")} h-[58px] px-[26px] sm:w-[282px] sm:shrink-0`}>
          <span className="text-[16px] font-semibold leading-[19px] text-brand">Ubicación</span>
          <span className="text-[14px] leading-[18px] text-placeholder">{fields[0].panel}</span>
        </Link>
        <Link href="/buscar/dia" className={`${segment("dia")} h-[58px] px-[26px] sm:w-[250px] sm:shrink-0`}>
          <span className="text-[16px] font-semibold leading-[19px] text-brand">Dia</span>
          <span className="text-[14px] leading-[18px] text-placeholder">
            {day ? `${day} de abril de 2025` : fields[1].panel}
          </span>
        </Link>
        <div
          className={`${segment("hora")} h-[58px] flex-row items-center gap-[9px] pl-[23px] pr-[8px] sm:h-[70px] sm:w-[340px] sm:shrink-0 ${
            active === "hora" ? "" : "sm:!bg-transparent sm:!shadow-[0_8px_4px_rgba(0,0,0,0.08)]"
          }`}
        >
          <Link href="/buscar/hora" className="flex min-w-0 flex-1 flex-col justify-center self-stretch">
            <span className="text-[16px] font-semibold leading-[19px] text-brand">Hora</span>
            <span className={`truncate text-[14px] leading-[18px] ${active === "hora" ? "text-meta" : "text-placeholder"}`}>
              {hour ?? fields[2].panel}
            </span>
          </Link>
          <button
            type="button"
            onClick={() => router.push("/")}
            className="flex h-[39px] shrink-0 items-center gap-[12px] rounded-[32px] bg-brand-btn pl-[14px] pr-[16px] text-[15px] font-medium text-white transition-[filter,transform] hover:brightness-110 active:scale-[0.97]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/buscar/90cc7.svg" alt="" width={22} height={23} />
            Buscar
          </button>
        </div>
      </div>

      {active === "ubicacion" && (
        <div className="animate-pop absolute left-0 top-[78px] z-30 w-full max-w-[336px] rounded-[32px] bg-white px-[10px] pb-[10px] pt-[13px] shadow-pop">
          <div className="flex flex-col gap-[10px]">
            <p className="pl-[0px] text-[16px] font-bold text-ink">
              <span className="inline-block w-[190px] text-center">Busqueda reciente</span>
            </p>
            {recent.map((r) => (
              <Link
                key={r}
                href="/buscar/dia"
                className="flex h-[67px] items-center gap-[14px] rounded-[18px] p-[15px] transition-colors hover:bg-grey-1/60"
              >
                <span className="grid size-[58px] shrink-0 place-items-center rounded-[12px] bg-grey-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/figma/buscar/1f72f.svg" alt="" width={40} height={40} />
                </span>
                <span className="text-[16px] font-medium text-black/80">{r}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {active === "dia" && (
        <div className="animate-pop absolute left-1/2 top-[77px] z-30 w-[317px] -translate-x-1/2 rounded-[32px] bg-white px-[10px] pb-[20px] pt-[10px] shadow-pop sm:left-[241px] sm:translate-x-0">
          <div className="flex flex-col items-center gap-[14px] pb-[15px] pt-[30px] text-center font-medium">
            <p className="text-[16px] leading-[32px]">Abril 2025</p>
            <div className="grid w-[275px] grid-cols-7 text-[11px] text-black/50">
              {weekdays.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <div className="grid w-[275px] grid-cols-7 gap-y-[6px] text-[10px]">
              {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => {
                const past = d < 3;
                const today = d === 3;
                const selected = day === d;
                return (
                  <button
                    key={d}
                    type="button"
                    disabled={past}
                    onClick={() => {
                      setDay(d);
                      router.push("/buscar/hora");
                    }}
                    style={d === 1 ? { gridColumnStart: 2 } : undefined}
                    className={`mx-auto grid size-[26px] place-items-center rounded-full transition-colors ${
                      past
                        ? "cursor-not-allowed text-placeholder"
                        : selected
                          ? "bg-brand text-white"
                          : today
                            ? "font-semibold text-brand-bright hover:bg-grey-1"
                            : "text-black/80 hover:bg-grey-1"
                    }`}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {active === "hora" && (
        <div className="animate-pop absolute right-0 top-[82px] z-30 w-[226px] rounded-[32px] bg-white py-[14px] shadow-pop sm:right-auto sm:left-[552px]">
          <div className="relative max-h-[207px] overflow-y-auto [scrollbar-width:none]">
            {hours.map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => {
                  setHour(h);
                  router.push("/");
                }}
                className={`block h-[52px] w-[180px] translate-x-[18px] rounded-[16px] text-center text-[16px] font-medium transition-colors hover:bg-grey-1 ${
                  hour === h ? "bg-grey-1 text-brand" : "text-black"
                }`}
              >
                {h}
              </button>
            ))}
          </div>
          <span aria-hidden className="absolute right-[18px] top-[28px] h-[116px] w-[2px] rounded-[32px] bg-black" />
        </div>
      )}
    </div>
  );
}

/** Buscador compacto del encabezado (pantalla Reserva). */
export function SearchInline() {
  const items = [
    { key: "ubicacion", label: "Ubicación", hint: "¿Donde desea jugar?", w: "w-[272px]", pl: "pl-[28px]" },
    { key: "dia", label: "Dia", hint: "¿Que dia deseas jugar?", w: "w-[252px]", pl: "pl-[24px]" },
    { key: "hora", label: "Hora", hint: "¿Que hora desea juagar?", w: "flex-1", pl: "pl-[11px]" },
  ];
  return (
    <div
      role="search"
      className="flex h-[69px] w-[803px] items-center rounded-[34px] border border-[#cfcece] bg-white shadow-[0_4px_4px_rgba(0,0,0,0.25)]"
    >
      {items.map((it, i) => (
        <div key={it.key} className={`flex h-full items-center ${it.w}`}>
          {i > 0 && <span aria-hidden className="h-[50px] w-px shrink-0 bg-line" />}
          <Link
            href={`/buscar/${it.key}`}
            className={`flex h-full flex-1 flex-col justify-center rounded-[34px] transition-colors hover:bg-grey-1/70 ${it.pl}`}
          >
            <span className={`text-[20px] font-semibold leading-[24px] text-brand ${i === 2 ? "pl-[5px]" : ""}`}>{it.label}</span>
            <span className="text-[14px] font-semibold leading-[18px] text-placeholder">{it.hint}</span>
          </Link>
        </div>
      ))}
      <Link
        href="/buscar/ubicacion"
        aria-label="Buscar canchas"
        className="mr-[15px] grid size-[44px] shrink-0 place-items-center rounded-full transition-transform hover:scale-105 active:scale-95"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/figma/reserva/81f5b.png" alt="" width={41} height={41} className="rounded-[23px]" />
      </Link>
    </div>
  );
}
