"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/components/favorites";
import { ListingCard } from "@/components/site/ListingCard";
import { ButtonLink } from "@/components/ui/Button";
import { courts } from "@/lib/data";

export function Favorites() {
  const { ids } = useFavorites();
  const list = courts.filter((c) => ids.includes(c.slug));
  if (!list.length) {
    return (
      <div className="mt-10 max-w-md">
        <Heart className="size-10 text-ink-3" strokeWidth={1.5} />
        <h2 className="mt-4 text-[22px] font-semibold">Aún no guardas canchas</h2>
        <p className="mt-2 text-ink-2">Toca el corazón en cualquier cancha para guardarla aquí y encontrarla rápido la próxima vez.</p>
        <ButtonLink href="/" variant="dark" className="mt-6">
          Explorar canchas
        </ButtonLink>
      </div>
    );
  }
  return (
    <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {list.map((c) => (
        <ListingCard key={c.slug} court={c} />
      ))}
    </div>
  );
}
