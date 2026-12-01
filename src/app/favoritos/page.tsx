import { PageShell } from "@/components/site/PageShell";
import { Favorites } from "./Favorites";

export const metadata = { title: "Favoritos" };

export default function FavoritosPage() {
  return (
    <PageShell>
      <main className="mx-auto min-h-[60dvh] max-w-[1760px] px-6 py-10 lg:px-10 lg:py-14 xl:px-20">
        <h1 className="text-[32px] font-bold tracking-[-0.025em]">Favoritos</h1>
        <Favorites />
      </main>
    </PageShell>
  );
}
