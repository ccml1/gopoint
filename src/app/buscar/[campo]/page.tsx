import { notFound } from "next/navigation";
import Link from "next/link";
import { CourtsSection } from "@/components/CourtCard";
import { Header } from "@/components/Header";
import { SearchPanel, type SearchField } from "@/components/Search";
import { courts } from "@/lib/data";

const campos: SearchField[] = ["ubicacion", "dia", "hora"];

export function generateStaticParams() {
  return campos.map((campo) => ({ campo }));
}

export const metadata = { title: "Buscar canchas · GoPoint" };

// Pantallas "Busqueda de ubicacion / Dia / Hora": buscador activo + panel + fondo atenuado.
export default async function BuscarPage({ params }: { params: Promise<{ campo: string }> }) {
  const { campo } = await params;
  if (!campos.includes(campo as SearchField)) notFound();

  return (
    <div className="min-h-dvh">
      <Header variant="minimal" />
      <div className="relative z-30 bg-white px-4 pb-6 pt-6 sm:px-6 md:pb-[31px] md:pt-[29px]">
        <SearchPanel active={campo as SearchField} />
      </div>
      <main className="relative">
        <div className="pt-[43px]">
          <CourtsSection courts={courts} image="/figma/buscar/c3750.png" rounded />
        </div>
        {/* Modal: fondo rgba(0,0,0,0.2) que cierra el panel */}
        <Link href="/" aria-label="Cerrar búsqueda" className="absolute inset-0 z-20 block bg-black/20" />
      </main>
    </div>
  );
}
