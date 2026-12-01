import { Globe } from "lucide-react";
import Link from "next/link";

const columns = [
  {
    title: "Asistencia",
    links: [
      { label: "Centro de ayuda", href: "/#preguntas" },
      { label: "Reportes de la comunidad", href: "/#preguntas" },
      { label: "Opciones de cancelación", href: "/#preguntas" },
      { label: "Problemas con una cancha", href: "/#preguntas" },
    ],
  },
  {
    title: "Modo socio",
    links: [
      { label: "Pon tu cancha en GoPoint", href: "/registro?rol=socio" },
      { label: "Requisitos para publicar", href: "/registro?rol=socio" },
      { label: "Panel del socio", href: "/socio" },
      { label: "Capacitaciones para socios", href: "/socio/soporte" },
    ],
  },
  {
    title: "GoPoint",
    links: [
      { label: "Quiénes somos", href: "/quienes-somos" },
      { label: "Partidos y equipos", href: "/jugadores" },
      { label: "Torneos", href: "/torneos" },
      { label: "Novedades", href: "/quienes-somos" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line-soft bg-surface-2">
      <div className="mx-auto max-w-[1760px] px-6 lg:px-10 xl:px-20">
        <div className="grid gap-8 py-12 md:grid-cols-3">
          {columns.map((c) => (
            <div key={c.title} className="border-b border-line pb-8 last:border-0 md:border-0 md:pb-0">
              <h2 className="mb-4 text-sm font-semibold">{c.title}</h2>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col-reverse gap-4 border-t border-line py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>© 2025 GoPoint, Inc.</span>
            <span aria-hidden>·</span>
            <Link href="/#preguntas" className="hover:underline">Privacidad</Link>
            <span aria-hidden>·</span>
            <Link href="/#preguntas" className="hover:underline">Términos</Link>
            <span aria-hidden>·</span>
            <Link href="/#preguntas" className="hover:underline">Mapa del sitio</Link>
          </p>
          <div className="flex items-center gap-6 font-semibold">
            <span className="flex items-center gap-2">
              <Globe className="size-4" strokeWidth={2} />
              Español (PE)
            </span>
            <span>S/ PEN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
