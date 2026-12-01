"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconCalendar, IconDashboard, IconLogout, IconPay, IconStadium, IconSupport, IconUser } from "./icons";

const items = [
  { href: "/socio", label: "Dashboard", Icon: IconDashboard },
  { href: "/socio/reservas", label: "Reservas", Icon: IconCalendar },
  { href: "/socio/mis-canchas", label: "Mis canchas", Icon: IconStadium },
  { href: "/socio/pagos", label: "Pagos", Icon: IconPay },
  { href: "/socio/soporte", label: "Soporte", Icon: IconSupport },
  { href: "/socio/perfil", label: "Perfil", Icon: IconUser },
];

export function Sidebar() {
  const path = usePathname();
  return (
    <aside className="z-10 bg-white md:sticky md:top-0 md:h-dvh md:w-[118px] md:shrink-0">
      <nav
        aria-label="Panel del socio"
        className="flex overflow-x-auto md:h-full md:flex-col md:overflow-visible"
      >
        <Link href="/" className="hidden flex-col items-center pb-[14px] pt-[12px] md:flex" aria-label="GoPoint, ir al inicio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/home/c1a71.png" alt="" width={44} height={42} className="mix-blend-hard-light" />
          <span className="mt-[2px] text-[15px] font-bold leading-none text-brand">GoPoint</span>
        </Link>
        {items.map(({ href, label, Icon }) => {
          const active = path === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-w-[88px] flex-col items-center justify-center gap-[4px] border-[#dedede] px-2 py-[10px] text-[12px] transition-colors md:h-[84px] md:min-w-0 md:border-t ${
                active ? "bg-[#ebf3e8] text-brand" : "text-black hover:bg-grey-1/60"
              }`}
            >
              <Icon size={34} />
              <span className="whitespace-nowrap">{label}</span>
            </Link>
          );
        })}
        <Link
          href="/"
          className="flex min-w-[96px] flex-col items-center justify-center gap-[6px] border-[#dedede] px-2 py-[10px] text-[12px] text-black transition-colors hover:bg-grey-1/60 md:mt-[6px] md:h-[86px] md:border-t"
        >
          <IconLogout size={28} />
          <span className="whitespace-nowrap">Cerrar sesión</span>
        </Link>
      </nav>
    </aside>
  );
}
