import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourtActions } from "@/components/CourtActions";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SearchInline } from "@/components/Search";
import { courts } from "@/lib/data";

const R = "/figma/reserva";

const services = [
  { icon: `${R}/83134.png`, w: 52, h: 33, label: "5 Canchas sinteticas" },
  { icon: `${R}/00018.png`, w: 44, h: 55, label: "Torneos y Campeonatos" },
  { icon: `${R}/43845.png`, w: 51, h: 49, label: "Estacionamiento" },
  { icon: `${R}/fa304.png`, w: 59, h: 49, label: "Tienda" },
  { icon: `${R}/d485a.png`, w: 39, h: 44, label: "Vestuario" },
  { icon: `${R}/74624.png`, w: 37, h: 39, label: "Academia deportivas" },
];

const reviews = [
  { name: "David Rodriguez", avatar: "/figma/home/95e86.png", stars: 5, when: "Hace 2 semanas" },
  { name: "Felipe Salas", avatar: `${R}/0b08a.png`, stars: 4, when: "Hace un mes" },
];

export function generateStaticParams() {
  return courts.map((c) => ({ slug: c.slug }));
}

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-[3px]" aria-label={`${n} de 5 estrellas`}>
      {Array.from({ length: n }, (_, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={i} src="/figma/home/a454c.png" alt="" width={10} height={10} className="size-[10px]" />
      ))}
    </span>
  );
}

function Icon({ src, w, h }: { src: string; w: number; h: number }) {
  return (
    <span className="grid w-[77px] shrink-0 place-items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={w} height={h} style={{ width: w, height: h }} className="object-contain" />
    </span>
  );
}

export default async function CourtPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const court = courts.find((c) => c.slug === slug);
  if (!court) notFound();
  // El prototipo detalla una sola sede (Deportop Sede Javier Prado); se reutiliza su ficha.
  const title = court.name.split(",")[0];

  return (
    <>
      <Header variant="user" center={<SearchInline />} hideHostLink />
      <main className="mx-auto max-w-[1441px]">
        {/* Encabezado de la cancha + reserva */}
        <section className="px-4 pt-8 sm:px-6 lg:pl-[168px] lg:pr-[175px] lg:pt-[64px]">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <h1 className="text-[26px] font-semibold leading-[39px] sm:text-[32px]">{title}</h1>
            <CourtActions />
          </div>

          <div className="mt-6 grid gap-8 lg:mt-[30px] lg:grid-cols-[500px_465px] lg:justify-between lg:gap-0">
            <div className="relative aspect-square w-full overflow-hidden bg-grey-1 lg:w-[500px]">
              <Image src="/figma/home/7f96f.png" alt={`Cancha de ${title}`} fill priority sizes="(min-width:1024px) 500px, 100vw" className="object-cover" />
            </div>

            <aside className="h-fit rounded-[33px] bg-white px-[30px] pb-[46px] pt-[41px] shadow-card sm:px-[50px] lg:mt-[36px] lg:h-[374px] lg:w-[465px]">
              <p className="flex items-baseline gap-[22px] pl-0 sm:-ml-[21px]">
                <span className="text-[32px] font-semibold leading-[39px]">S/100</span>
                <span className="text-[24px] font-medium text-[#6c6c6c]">noche</span>
              </p>
              <div className="mt-[30px] grid h-[79px] grid-cols-[183px_1fr] items-center rounded-[5px] border border-black bg-white shadow-card">
                <button type="button" className="h-full rounded-l-[5px] pl-[26px] text-left transition-colors hover:bg-grey-1/60">
                  <span className="block text-[24px] font-bold leading-[29px]">Dia</span>
                  <span className="tabular block text-[20px] font-bold leading-[24px] text-[#8c8b8b]">15/03/2025</span>
                </button>
                <button type="button" className="h-full rounded-r-[5px] border-l border-black/70 pl-[20px] text-left transition-colors hover:bg-grey-1/60">
                  <span className="block text-[24px] font-bold leading-[29px]">Hora</span>
                  <span className="tabular block text-[20px] font-bold leading-[24px] text-[#8c8b8b]">08:00 pm</span>
                </button>
              </div>
              <Link
                href="/pago"
                className="mt-[64px] ml-0 grid h-[75px] place-items-center rounded-[5px] bg-brand text-[24px] font-bold text-white transition-[filter,transform] hover:brightness-110 active:scale-[0.98] sm:ml-[8px]"
              >
                Reserva
              </Link>
            </aside>
          </div>
        </section>

        <hr className="mx-4 mt-12 border-0 border-t-[1.5px] border-line-soft lg:mx-[81px] lg:mr-[88px] lg:mt-[63px] lg:mb-[1px]" />

        {/* Descripción */}
        <section className="px-4 sm:px-6 lg:px-0">
          <h2 className="mt-10 text-[32px] font-medium leading-[49px] sm:text-[40px] lg:mt-[48px] lg:pl-[190px]">Descripcion</h2>
          <div className="mt-6 grid gap-6 text-[18px] font-light sm:text-[24px] lg:mt-[39px] lg:grid-cols-[534px_1fr] lg:gap-y-[47px] lg:pl-[190px]">
            <div className="flex items-center gap-[18px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${R}/45db5.png`} alt="" width={63} height={47} className="h-[47px] w-[63px] object-contain" />
              <span>Futbol 7</span>
            </div>
            <div className="flex items-center gap-[21px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${R}/a2aa1.png`} alt="" width={30} height={47} className="h-[47px] w-[30px] object-contain" />
              <span>Av. Javier Prado Este 5849, La Molina. Lima. Perú</span>
            </div>
            <div className="flex items-center gap-[26px] lg:col-span-2 lg:pl-[9px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${R}/a7acd.png`} alt="" width={46} height={44} className="h-[44px] w-[46px] object-contain" />
              <p className="leading-[29px]">
                Lunes a Sabado: 08:00 a 12:00 hs.
                <br />
                Domingo: 10:00 a 10:00 hs.
              </p>
            </div>
          </div>

          <h2 className="mt-12 text-[32px] font-medium leading-[49px] sm:text-[40px] lg:mt-[44px] lg:pl-[196px] lg:pt-[9px]">Servicios del club</h2>
          <ul className="mt-6 grid gap-y-6 text-[18px] font-light sm:grid-cols-2 sm:text-[24px] lg:mt-[39px] lg:grid-cols-[690px_1fr] lg:gap-y-[22px] lg:pl-[186px]">
            {services.map((s) => (
              <li key={s.label} className="flex min-h-[55px] items-center gap-[6px]">
                <Icon src={s.icon} w={s.w} h={s.h} />
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <hr className="mx-4 mt-12 border-0 border-t-2 border-line-strong lg:ml-[97px] lg:mr-[85px] lg:mt-[48px]" />

        {/* Comentarios */}
        <section className="px-4 sm:px-6 lg:pl-[84px] lg:pr-[100px]">
          <h2 className="mt-10 text-[32px] font-semibold leading-[49px] sm:text-[40px] lg:ml-[21px] lg:mt-[46px]">Comentarios</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2 lg:mt-[37px] lg:grid-cols-[718px_1fr] lg:gap-0">
            {reviews.map((r) => (
              <article key={r.name} className="flex gap-[20px] lg:gap-[36px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.avatar} alt="" width={66} height={66} className="size-[66px] shrink-0 rounded-full object-cover" />
                <div className="pt-[4px]">
                  <h3 className="text-[22px] font-medium leading-[29px] sm:text-[24px]">{r.name}</h3>
                  <p className="text-[14px] font-light leading-[18px]">La Molina, Lima</p>
                  <p className="mt-[6px] flex items-center gap-[6px]">
                    <Stars n={r.stars} />
                    <span className="text-[10px] font-medium">.</span>
                    <span className="text-[10px] font-semibold">{r.when}</span>
                  </p>
                  <p className="mt-[14px] max-w-[434px] text-[18px] leading-[27px] sm:text-[22px]">
                    Estado de la cancha impecable, con servicos bien limpios y personal adecuado. Me encanto el lugar.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <hr className="mx-4 mt-12 border-0 border-t-2 border-line-strong lg:ml-[87px] lg:mr-[95px] lg:mt-[99px]" />

        {/* Mapa */}
        <section className="px-4 pb-[50px] sm:px-6 lg:px-[128px]">
          <h2 className="mt-10 text-[32px] font-medium leading-[49px] sm:text-[40px] lg:ml-[117px] lg:mt-[50px]">A donde iras</h2>
          <p className="mt-[14px] text-[20px] leading-[29px] sm:text-[24px] lg:ml-[107px]">Av. Javier Prado Este 5849</p>
          <div className="relative mt-[27px] aspect-[1176/511] w-full overflow-hidden rounded-[28px] sm:rounded-[52px]">
            <Image src={`${R}/c4f0c.png`} alt="Mapa con la ubicación de Deportop Sede Javier Prado" fill sizes="(min-width:1024px) 1176px, 100vw" className="object-cover" />
          </div>
        </section>
      </main>
      <div className="border-t border-[#b7b7b7]" />
      <Footer />
    </>
  );
}
