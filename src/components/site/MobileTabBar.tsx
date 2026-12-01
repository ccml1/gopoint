"use client";

import { CalendarCheck, Heart, Search, UserCircle2 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Explorar", Icon: Search },
  { href: "/favoritos", label: "Favoritos", Icon: Heart },
  { href: "/mis-reservas", label: "Reservas", Icon: CalendarCheck },
  { href: "/perfil", label: "Perfil", Icon: UserCircle2 },
];

/** Barra inferior del celular (se esconde en escritorio). */
export function MobileTabBar() {
  const path = usePathname();
  return (
    <>
      <div className="h-16 md:hidden" aria-hidden />
      <nav
        aria-label="Navegación principal"
        className="glass fixed inset-x-0 bottom-0 z-40 border-t border-line-soft pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="mx-auto flex h-16 max-w-md items-stretch justify-around">
          {items.map(({ href, label, Icon }) => {
            const active = href === "/" ? path === "/" : path.startsWith(href);
            return (
              <li key={href} className="flex-1">
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`press flex h-full flex-col items-center justify-center gap-1 text-[11px] font-semibold ${
                    active ? "text-brand" : "text-ink-2"
                  }`}
                >
                  <Icon className={`size-6 ${active ? "fill-brand-50" : ""}`} strokeWidth={active ? 2.2 : 1.75} />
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
