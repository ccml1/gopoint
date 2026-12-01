"use client";

import { Globe, Menu, Search, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { type Field, SearchBar, SearchPill, SearchSheet } from "@/components/site/SearchBar";
import { user } from "@/lib/data";

export type Auth = "guest" | "player";
type Initial = Partial<{ where: string; day: string; hour: string }>;

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" aria-label="GoPoint, ir al inicio" className="press flex shrink-0 items-center gap-1.5 rounded-lg">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/figma/home/c1a71.png" alt="" width={34} height={32} className="h-8 w-[34px] object-contain mix-blend-hard-light" />
      <span className={`text-[22px] font-extrabold tracking-[-0.03em] text-brand ${compact ? "hidden xl:inline" : ""}`}>GoPoint</span>
    </Link>
  );
}

const tabs = [
  { href: "/", label: "Canchas" },
  { href: "/jugadores", label: "Partidos" },
  { href: "/torneos", label: "Torneos" },
];

function Tabs() {
  const path = usePathname();
  return (
    <nav aria-label="Secciones" className="flex items-center gap-1">
      {tabs.map((t) => {
        const active = t.href === "/" ? path === "/" || path.startsWith("/canchas") : path.startsWith(t.href);
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={active ? "page" : undefined}
            className={`press rounded-full px-4 py-2.5 text-base transition-colors ${
              active ? "font-semibold text-ink" : "text-ink-2 hover:bg-surface-3 hover:text-ink"
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}

type Item = { label: string; href: string; strong?: boolean } | "divider";

const guestMenu: Item[] = [
  { label: "Regístrate", href: "/registro", strong: true },
  { label: "Inicia sesión", href: "/login" },
  "divider",
  { label: "Pon tu cancha en GoPoint", href: "/registro?rol=socio" },
  { label: "Partidos y equipos", href: "/jugadores" },
  { label: "Centro de ayuda", href: "/#preguntas" },
];

const playerMenu: Item[] = [
  { label: "Mis reservas", href: "/mis-reservas", strong: true },
  { label: "Favoritos", href: "/favoritos", strong: true },
  { label: "Partidos y equipos", href: "/jugadores", strong: true },
  "divider",
  { label: "Mi perfil", href: "/perfil" },
  { label: "Torneos", href: "/torneos" },
  { label: "Panel del socio", href: "/socio" },
  { label: "Centro de ayuda", href: "/#preguntas" },
  "divider",
  { label: "Cerrar sesión", href: "/" },
];

function AccountMenu({ auth, initialOpen }: { auth: Auth; initialOpen: boolean }) {
  const [open, setOpen] = useState(initialOpen);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const items = auth === "player" ? playerMenu : guestMenu;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={auth === "player" ? `Menú de ${user.name}` : "Menú de cuenta"}
        onClick={() => setOpen((v) => !v)}
        className="press flex h-12 items-center gap-3 rounded-full border border-line bg-white pl-3.5 pr-1.5 transition-shadow hover:shadow-card"
      >
        <Menu className="size-4" strokeWidth={2.4} />
        {auth === "player" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.avatar} alt="" width={32} height={32} className="size-8 rounded-full object-cover" />
        ) : (
          <span className="grid size-8 place-items-center rounded-full bg-ink-2">
            <svg viewBox="0 0 32 32" className="size-8 fill-white" aria-hidden>
              <path d="M16 .7C7.56.7.7 7.56.7 16S7.56 31.3 16 31.3 31.3 24.44 31.3 16 24.44.7 16 .7zm0 28c-4.02 0-7.6-1.88-9.93-4.81a12.43 12.43 0 0 1 6.45-4.4A6.5 6.5 0 0 1 9.5 14a6.5 6.5 0 0 1 13 0 6.51 6.51 0 0 1-3.02 5.5 12.42 12.42 0 0 1 6.45 4.4A12.67 12.67 0 0 1 16 28.7z" />
            </svg>
          </span>
        )}
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-[calc(100%+8px)] z-[60] w-64 origin-top-right animate-pop overflow-hidden rounded-xl bg-white py-2 shadow-float">
          {items.map((it, i) =>
            it === "divider" ? (
              <div key={i} role="separator" className="my-2 h-px bg-line-soft" />
            ) : (
              <Link
                key={it.label}
                href={it.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className={`block px-4 py-3 text-sm transition-colors hover:bg-surface-2 ${it.strong ? "font-semibold" : ""}`}
              >
                {it.label}
              </Link>
            ),
          )}
        </div>
      )}
    </div>
  );
}

/** Píldora de búsqueda del celular. */
function MobileSearchTrigger({ initial, onOpen }: { initial?: Initial; onOpen: () => void }) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={onOpen}
        className="press flex h-14 min-w-0 flex-1 items-center gap-3 rounded-full border border-line-soft bg-white px-5 text-left shadow-card"
      >
        <Search className="size-5 shrink-0" strokeWidth={2.6} />
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold">{initial?.where || "¿Dónde quieres jugar?"}</span>
          <span className="block truncate text-xs text-ink-2">Cualquier día · Cualquier hora</span>
        </span>
      </button>
      <Link href="/#canchas" aria-label="Filtros" className="press grid size-12 shrink-0 place-items-center rounded-full border border-line">
        <SlidersHorizontal className="size-4" strokeWidth={2.2} />
      </Link>
    </div>
  );
}

/**
 * Encabezado del sitio.
 * - mode "home": buscador grande que se compacta a una píldora al hacer scroll.
 * - mode "compact": píldora central que despliega el buscador.
 * - mode "simple": solo logo (flujo de pago).
 */
export function Header({
  mode = "compact",
  auth = "guest",
  menuOpen = false,
  initial,
  initialField = null,
  label,
}: {
  mode?: "home" | "compact" | "simple";
  auth?: Auth;
  menuOpen?: boolean;
  initial?: Initial;
  initialField?: Field | null;
  label?: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState<Field | null | "open">(initialField ? initialField : null);
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    if (mode !== "home") return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mode]);

  useEffect(() => {
    if (initialField && window.matchMedia("(max-width: 767px)").matches) setSheet(true);
  }, [initialField]);

  if (mode === "simple") {
    return (
      <header className="border-b border-line-soft bg-white">
        <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-6 md:px-10">
          <Logo />
          {label && <span className="text-sm font-semibold text-ink-2">{label}</span>}
        </div>
      </header>
    );
  }

  const showBigSearch = (mode === "home" && !scrolled) || expanded !== null;
  const openField: Field | null = expanded === "open" ? "where" : (expanded as Field | null);

  return (
    <>
      <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled || mode !== "home" ? "border-b border-line-soft" : ""}`}>
        {/* Celular */}
        <div className="px-6 py-3 md:hidden">
          <MobileSearchTrigger initial={initial} onOpen={() => setSheet(true)} />
        </div>

        {/* Escritorio */}
        <div className="mx-auto hidden max-w-[1760px] px-6 md:block lg:px-10 xl:px-20">
          <div className="flex h-20 items-center justify-between gap-6">
            <div className="flex-1">
              <Logo compact={!showBigSearch} />
            </div>
            <div className="flex justify-center">
              {showBigSearch ? (
                <div className="hidden lg:block">
                  <Tabs />
                </div>
              ) : (
                <div className="animate-pop">
                  <SearchPill initial={initial} onOpen={(f) => setExpanded(f)} />
                </div>
              )}
            </div>
            <div className="flex flex-1 items-center justify-end gap-1">
              <Link href="/registro?rol=socio" className="press hidden whitespace-nowrap rounded-full px-4 py-3 text-sm font-semibold hover:bg-surface-3 lg:block">
                Pon tu cancha en GoPoint
              </Link>
              <button type="button" aria-label="Idioma y moneda" className="press hidden size-10 place-items-center rounded-full hover:bg-surface-3 lg:grid">
                <Globe className="size-[18px]" strokeWidth={2} />
              </button>
              <div className="ml-1">
                <AccountMenu auth={auth} initialOpen={menuOpen} />
              </div>
            </div>
          </div>
          {showBigSearch && (
            <div className="animate-fade pb-6 pt-1">
              <SearchBar
                key={openField ?? "home"}
                initial={initial}
                initialField={openField}
                onDone={() => setExpanded(null)}
              />
            </div>
          )}
        </div>
      </header>

      {/* Fondo atenuado cuando el buscador se despliega sobre una página */}
      {expanded !== null && (
        <div className="fixed inset-0 z-40 hidden animate-fade bg-black/25 md:block" onClick={() => setExpanded(null)} aria-hidden />
      )}

      <SearchSheet open={sheet} onClose={() => setSheet(false)} initial={initial} initialField={initialField ?? "where"} />
    </>
  );
}
