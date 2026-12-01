import { notFound } from "next/navigation";
import { type HomeParams, HomeView } from "@/components/site/HomeView";
import type { Field } from "@/components/site/SearchBar";

const map: Record<string, Field> = { ubicacion: "where", dia: "day", hora: "hour" };

export function generateStaticParams() {
  return Object.keys(map).map((campo) => ({ campo }));
}

export const metadata = { title: "Buscar canchas" };

// Abre la página de inicio con el panel del buscador correspondiente ya desplegado.
export default async function BuscarPage({
  params,
  searchParams,
}: {
  params: Promise<{ campo: string }>;
  searchParams: Promise<HomeParams>;
}) {
  const { campo } = await params;
  const field = map[campo];
  if (!field) notFound();
  return <HomeView params={await searchParams} initialField={field} />;
}
