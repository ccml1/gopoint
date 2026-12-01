import Link from "next/link";

const columns = [
  {
    title: "Asistencia",
    links: [
      { label: "Centro de ayuda", href: "/#preguntas" },
      { label: "Reportes de comunidad", href: "/#preguntas" },
      { label: "Opciones de cancelación", href: "/#preguntas" },
      { label: "Problemas con las canchas deportivas", href: "/#preguntas" },
    ],
  },
  {
    title: "Modo Anfitrion",
    links: [
      { label: "Requisitos para poner tu cancha en GoPoint", href: "/registro?rol=socio" },
      { label: "Pon tu cancha en GoPoint", href: "/registro?rol=socio" },
      { label: "Dueño con responsabilidad", href: "/socio" },
      { label: "Capacitaciones para trabajar en GoPoint", href: "/socio/soporte" },
    ],
  },
  {
    title: "GoPoint",
    links: [
      { label: "Quienes somos", href: "/quienes-somos" },
      { label: "Nuevas actualizaciones", href: "/quienes-somos" },
      { label: "Comunidad GoPoint", href: "/jugadores" },
    ],
  },
];

const legal = ["Privacidad", "Términos", "Mapa del sitio"];

const social = [
  { src: "/figma/home/4bc39.svg", label: "Facebook" },
  { src: "/figma/home/185f9.svg", label: "X" },
  { src: "/figma/home/a9601.svg", label: "Instagram" },
];

export function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-[1441px]">
        <div className="grid gap-10 px-6 pb-10 pt-12 sm:grid-cols-2 md:min-h-[321px] md:grid-cols-[447px_418px_1fr] md:gap-0 md:pl-[132px] md:pr-6 md:pt-[48px]">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-[14px] font-bold leading-[20px]">{col.title}</h2>
              <ul className="mt-[21px] space-y-[8px] md:mt-[20px]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="inline-block py-[3px] text-[14px] font-medium leading-[19px] text-black transition-colors hover:text-brand hover:underline"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-line-soft">
          <div className="flex flex-col gap-4 px-6 py-5 text-[14px] font-medium md:h-[56px] md:flex-row md:items-center md:justify-between md:py-0 md:pl-[39px] md:pr-[49px]">
            <div className="flex flex-wrap items-center gap-x-[14px] gap-y-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/figma/home/c1a71.png" alt="" width={23} height={22} className="mix-blend-hard-light" />
              <span className="-ml-[4px]">2025 GoPoint, Inc.</span>
              {legal.map((l) => (
                <span key={l} className="flex items-center gap-[14px]">
                  <span aria-hidden>·</span>
                  <Link href="/#preguntas" className="hover:text-brand hover:underline">
                    {l}
                  </Link>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-[26px]">
              <span className="flex items-center gap-[10px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/figma/home/b0904.svg" alt="" width={16} height={16} />
                Español (PE)
              </span>
              <span>S/. PEN</span>
              <span className="flex items-center gap-[13px]">
                {social.map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="grid size-[24px] place-items-center rounded-full transition-opacity hover:opacity-70"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.src} alt="" width={16} height={16} />
                  </a>
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
