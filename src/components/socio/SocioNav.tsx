"use client";

import { CalendarDays, CircleHelp, Home, LayoutList, Menu, Wallet } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/site/Header";
import { user } from "@/lib/data";

const tabs = [
  { href: "/socio", label: "Hoy", Icon: Home },
  { href: "/socio/reservas", label: "Reservas", Icon: CalendarDays },
  { href: "/socio/mis-canchas", label: "Mis canchas", Icon: LayoutList },
  { href: "/socio/pagos", label: "Pagos", Icon: Wallet },
  { href: "/socio/soporte", label: "Soporte", Icon: CircleHelp },
];

function Account() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Menú del socio"
        className="press flex h-12 items-center gap-3 rounded-full border border-line pl-3.5 pr-1.5 hover:shadow-card"
      >
        <Menu className="size-4" strokeWidth={2.4} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={user.avatar} alt="" width={32} height={32} className="size-8 rounded-full object-cover" />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-[calc(100%+8px)] z-50 w-60 origin-top-right animate-pop rounded-xl bg-white py-2 shadow-float">
          {[
            { l: "Perfil del negocio", h: "/socio/perfil", s: true },
            { l: "Cambiar a modo jugador", h: "/?menu=jugador", s: true },
            { l: "Centro de ayuda", h: "/socio/soporte" },
            { l: "Cerrar sesión", h: "/" },
          ].map((i) => (
            <Link key={i.l} href={i.h} role="menuitem" onClick={() => setOpen(false)} className={`block px-4 py-3 text-sm hover:bg-surface-2 ${i.s ? "font-semibold" : ""}`}>
              {i.l}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function SocioHeader() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-line-soft bg-white">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-6 px-6 md:px-10">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="hidden rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700 sm:inline">Modo socio</span>
        </div>
        <nav aria-label="Panel del socio" className="hidden items-center gap-1 md:flex">
          {tabs.map((t) => {
            const active = path === t.href;
            return (
              <Link
                key={t.href}
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={`press relative rounded-full px-4 py-2.5 text-sm transition-colors ${active ? "font-semibold" : "text-ink-2 hover:bg-surface-3 hover:text-ink"}`}
              >
                {t.label}
                {active && <span className="absolute inset-x-4 -bottom-[17px] h-0.5 rounded-full bg-ink" aria-hidden />}
              </Link>
            );
          })}
        </nav>
        <Account />
      </div>
    </header>
  );
}

export function SocioTabBar() {
  const path = usePathname();
  return (
    <>
      <div className="h-16 md:hidden" aria-hidden />
      <nav aria-label="Panel del socio" className="glass fixed inset-x-0 bottom-0 z-40 border-t border-line-soft pb-[env(safe-area-inset-bottom)] md:hidden">
        <ul className="flex h-16">
          {tabs.map(({ href, label, Icon }) => {
            const active = path === href;
            return (
              <li key={href} className="flex-1">
                <Link href={href} aria-current={active ? "page" : undefined} className={`press flex h-full flex-col items-center justify-center gap-1 text-[10px] font-semibold ${active ? "text-brand" : "text-ink-2"}`}>
                  <Icon className="size-[22px]" strokeWidth={active ? 2.2 : 1.75} />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
