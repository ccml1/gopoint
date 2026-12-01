"use client";

import { Heart } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

type Ctx = { ids: string[]; toggle: (slug: string) => void; has: (slug: string) => boolean };

const FavoritesContext = createContext<Ctx | null>(null);
const KEY = "gopoint:favoritos";

/** Favoritos por visitante (conveniencia local; se guarda en localStorage si está disponible). */
export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setIds(JSON.parse(raw));
    } catch {
      /* almacenamiento no disponible */
    }
  }, []);

  const toggle = useCallback((slug: string) => {
    setIds((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* sin almacenamiento */
      }
      return next;
    });
  }, []);

  const has = useCallback((slug: string) => ids.includes(slug), [ids]);

  return <FavoritesContext.Provider value={{ ids, toggle, has }}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites fuera de FavoritesProvider");
  return ctx;
}

/** Corazón de favorito sobre la foto (como en las tarjetas de alojamiento). */
export function HeartButton({ slug, name, variant = "overlay" }: { slug: string; name: string; variant?: "overlay" | "inline" }) {
  const { has, toggle } = useFavorites();
  const active = has(slug);
  const [pulse, setPulse] = useState(false);

  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(slug);
    setPulse(true);
  };

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className="press flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold underline-offset-2 hover:bg-surface-3"
      >
        <Heart className={`size-4 ${active ? "fill-brand stroke-brand" : ""}`} strokeWidth={2} />
        <span className="underline">{active ? "Guardado" : "Guardar"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={active ? `Quitar ${name} de favoritos` : `Guardar ${name} en favoritos`}
      className="press absolute right-2.5 top-2.5 z-10 grid size-10 place-items-center rounded-full"
    >
      <Heart
        onAnimationEnd={() => setPulse(false)}
        className={`size-6 drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] transition-colors ${
          active ? "fill-brand stroke-white" : "fill-black/45 stroke-white"
        } ${pulse ? "animate-[pop-in_260ms_var(--ease-out-expo)]" : ""}`}
        strokeWidth={2}
      />
    </button>
  );
}
