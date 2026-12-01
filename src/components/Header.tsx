"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { user } from "@/lib/data";

export type HeaderVariant = "guest" | "user" | "minimal";

type MenuItem = { label: string; href: string } | "divider";

const guestMenu: MenuItem[] = [
  { label: "Inicia sesión", href: "/login" },
  { label: "Regístrate", href: "/registro" },
  "divider",
  { label: "Pon tu cancha en GoPoint", href: "/registro?rol=socio" },
  { label: "Contáctanos", href: "/quienes-somos" },
  { label: "Centro de ayuda", href: "/#preguntas" },
];

const userMenu: MenuItem[] = [
  { label: "Notificaciones", href: "/mis-reservas" },
  { label: "Lista de favoritos", href: "/" },
  { label: "Comunidad", href: "/jugadores" },
  "divider",
  { label: "Mi perfil", href: "/perfil" },
  { label: "Mis reservas", href: "/mis-reservas" },
  { label: "Centro de ayuda", href: "/#preguntas" },
  "divider",
  { label: "Cerrar sesión", href: "/" },
];

const userNav = [
  { label: "Torneos", href: "/torneos" },
  { label: "Buscar equipo", href: "/equipos" },
  { label: "Buscar Jugador", href: "/jugadores" },
];

export function Logo() {
  return (
    <Link
      href="/"
      className="group flex shrink-0 items-center gap-[7px] rounded-xl"
      aria-label="GoPoint, ir al inicio"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/figma/home/c1a71.png"
        alt=""
        width={74}
        height={75}
        className="h-[48px] w-[47px] object-cover mix-blend-hard-light transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 md:h-[75px] md:w-[74px]"
      />
      <span className="text-shadow-brand text-[24px] font-bold leading-none text-brand md:text-[32px]">
        GoPoint
      </span>
    </Link>
  );
}

function Avatar({ size = 41 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={user.avatar}
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="shrink-0 rounded-full object-cover"
    />
  );
}

function Dropdown({
  items,
  className,
  compact,
  onNavigate,
  extra,
}: {
  items: MenuItem[];
  className: string;
  compact?: boolean;
  onNavigate: () => void;
  extra?: MenuItem[];
}) {
  const row = compact
    ? "px-[17px] py-[10px] text-[12px] md:py-[3px] md:leading-[18px]"
    : "px-[26px] py-[11px] text-[12px]";
  const lead = extra?.length ?? 0;
  const list = extra ? [...extra, ...items] : items;
  return (
    <div
      role="menu"
      className={`animate-pop absolute z-50 origin-top-right overflow-hidden rounded-[32px] bg-white shadow-pop ${className}`}
    >
      {list.map((item, i) =>
        item === "divider" ? (
          <div
            key={`d${i}`}
            className={`my-[4px] h-px bg-placeholder ${i < lead ? "md:hidden" : ""}`}
            role="separator"
          />
        ) : (
          <Link
            key={item.label + i}
            href={item.href}
            role="menuitem"
            onClick={onNavigate}
            className={`block font-medium text-black transition-colors hover:bg-grey-1 focus-visible:bg-grey-1 ${row} ${
              i < lead ? "md:hidden" : ""
            }`}
          >
            {item.label}
          </Link>
        ),
      )}
    </div>
  );
}

export function Header({
  variant = "guest",
  menuOpen = false,
  center,
  hideHostLink = false,
  nav = true,
  active,
  showName = true,
}: {
  variant?: HeaderVariant;
  menuOpen?: boolean;
  /** Contenido central opcional (buscador compacto de la pantalla Reserva). */
  center?: React.ReactNode;
  hideHostLink?: boolean;
  /** Muestra Torneos / Buscar equipo / Buscar Jugador (variante "user"). */
  nav?: boolean;
  /** Ruta activa de la navegación (se subraya, como en Figma). */
  active?: string;
  showName?: boolean;
}) {
  const [open, setOpen] = useState(menuOpen);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="relative z-40 border-b border-line-soft bg-white">
      <div
        className={`mx-auto flex max-w-[1441px] items-center justify-between gap-4 pl-4 pr-4 md:pl-[42px] md:pr-[38px] ${
          center ? "h-[76px] md:h-[145px] md:pl-[39px]" : "h-[76px] md:h-[118px]"
        }`}
      >
        <Logo />
        {center && <div className="hidden min-w-0 flex-1 justify-center lg:flex">{center}</div>}

        <div className="flex items-center">
          {variant === "user" && nav && !center && (
            <nav aria-label="Principal" className="mr-[21px] hidden items-center gap-[61px] lg:flex">
              {userNav.map((n, i) => (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active === n.href ? "page" : undefined}
                  className={`text-[14px] font-medium text-black transition-colors hover:text-brand ${
                    i === userNav.length - 1 ? "mr-[-16px]" : ""
                  } ${active === n.href ? "underline decoration-from-font" : ""}`}
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          )}

          {!hideHostLink && <Link
            href="/registro?rol=socio"
            className={`hidden text-[14px] font-medium text-black underline decoration-from-font transition-colors hover:text-brand md:block ${
              variant === "guest" ? "mr-[10px]" : "mr-[21px]"
            } ${variant === "user" ? (showName ? "lg:ml-[45px]" : "lg:ml-[150px]") : ""}`}
          >
            Pon tu cancha en GoPoint
          </Link>}

          <div ref={ref} className="relative">
            {variant === "guest" && (
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={open}
                aria-label="Abrir menú de cuenta"
                onClick={() => setOpen((v) => !v)}
                className="flex h-[52px] w-[104px] items-center justify-between rounded-[32px] border border-line bg-white pl-[14px] pr-[8px] transition-shadow duration-200 hover:shadow-soft active:scale-[0.98] md:h-[61px] md:w-[118px] md:pl-[15px] md:pr-[9px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/figma/home/011a8.svg" alt="" width={37} height={27} className="h-[22px] w-[30px] md:h-[27px] md:w-[37px]" />
                <Avatar size={41} />
              </button>
            )}

            {variant === "user" && (
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={open}
                aria-label={`Menú de ${user.name}`}
                onClick={() => setOpen((v) => !v)}
                className="flex min-h-[44px] items-center gap-[10px] rounded-full pr-1 transition-opacity hover:opacity-80 active:scale-[0.98]"
              >
                <Avatar size={49} />
                {showName && <span className="hidden text-[20px] font-medium text-black sm:block">{user.name}</span>}
              </button>
            )}

            {variant === "minimal" && (
              <Link href="/perfil" aria-label="Mi perfil" className="block rounded-full">
                <Avatar size={50} />
              </Link>
            )}

            {open && variant === "guest" && (
              <Dropdown
                items={guestMenu}
                onNavigate={close}
                className="right-0 top-[calc(100%+3px)] w-[207px] py-[16px] md:right-[-22px]"
              />
            )}
            {open && variant === "user" && (
              <Dropdown
                items={userMenu}
                compact
                onNavigate={close}
                extra={[...userNav, { label: "Pon tu cancha en GoPoint", href: "/registro?rol=socio" }, "divider"]}
                className="right-0 top-[calc(100%-8px)] w-[200px] pb-[52px] pt-[14px] md:right-[-12px] md:w-[158px]"
              />
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

/** Encabezado simple del flujo de pago / paneles: logo grande + título a la derecha. */
export function SimpleHeader({ label }: { label?: string }) {
  return (
    <header className="border-b border-[#b7b7b7] bg-white">
      <div className="mx-auto flex h-[76px] max-w-[1441px] items-center justify-between px-4 md:h-[123px] md:pl-[26px] md:pr-[86px]">
        <Link href="/" className="group flex items-center gap-[12px] rounded-xl" aria-label="GoPoint, ir al inicio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/figma/home/c1a71.png"
            alt=""
            width={85}
            height={88}
            className="h-[50px] w-[48px] object-cover mix-blend-hard-light md:h-[88px] md:w-[85px]"
          />
          <span className="text-shadow-brand text-[24px] font-bold text-brand md:text-[32px]">GoPoint</span>
        </Link>
        {label && <span className="text-[20px] font-medium">{label}</span>}
      </div>
    </header>
  );
}
