import { CourtsSection } from "@/components/CourtCard";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header, type HeaderVariant } from "@/components/Header";
import { SearchPill } from "@/components/Search";
import { courts } from "@/lib/data";

const features = [
  {
    icon: "/figma/home/76534.png",
    w: 29,
    h: 33,
    measure: 287,
    title: "Reserva con seguridad",
    text: "Ahora puedes reserva tu cancha favorita de una manera sencilla y rapida por GoPoint. ",
  },
  {
    icon: "/figma/home/75b0d.png",
    w: 36,
    h: 34,
    measure: 298,
    title: "Optimiza tu experiencia",
    text: "Puedes reservar con anticipado el dia y la hora cuando desees, todo eso y muchas mas en GoPoint.",
  },
  {
    icon: "/figma/home/ab696.png",
    w: 30,
    h: 35,
    measure: 312,
    title: "Torneos y Eventos",
    text: "Puedes encontrar eventos y torneos en GoPoint en donde tu grupo pueda participar y ganar grandes premios.",
  },
];

// Las pantallas "Usuario no registrado / registrado / registrado 2" son la página principal
// con el menú de cuenta abierto: se muestran con ?menu=invitado | jugador | abierto.
function resolveHeader(menu?: string): { variant: HeaderVariant; open: boolean } {
  switch (menu) {
    case "invitado":
      return { variant: "guest", open: true };
    case "jugador":
      return { variant: "user", open: false };
    case "abierto":
      return { variant: "user", open: true };
    default:
      return { variant: "guest", open: false };
  }
}

export default async function Home({ searchParams }: { searchParams: Promise<{ menu?: string }> }) {
  const { menu } = await searchParams;
  const header = resolveHeader(menu);

  return (
    <>
      <Header variant={header.variant} menuOpen={header.open} key={menu ?? "base"} />
      <main>
        <div className="px-4 pb-10 pt-6 sm:px-6 md:pb-[69px] md:pt-[28px]">
          <SearchPill />
        </div>

        <CourtsSection courts={courts} />

        <section className="border-y-2 border-line-strong">
          <div className="mx-auto grid max-w-[1441px] gap-10 px-6 py-10 md:grid-cols-3 md:gap-6 lg:grid-cols-[445fr_453fr_432fr] lg:gap-0 lg:pb-[39px] lg:pl-[111px] lg:pr-6 lg:pt-[19px]">
            {features.map((f, i) => (
              <div key={f.title} className={i === 2 ? "lg:pl-[8px]" : ""}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.icon} alt="" width={f.w} height={f.h} style={{ width: f.w, height: f.h }} className="object-contain" />
                <h2 className="mt-[22px] text-[22px] font-semibold leading-[29px] lg:text-[24px]">{f.title}</h2>
                <p className="mt-[12px] text-[16px] font-medium leading-[20px] text-ink-muted" style={{ maxWidth: f.measure }}>
                  {f.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="preguntas" className="scroll-mt-6 border-b border-[#b7b7b7]">
          <div className="mx-auto flex max-w-[1441px] flex-col gap-10 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:pb-[39px] lg:pl-[56px] lg:pr-[83px] lg:pt-[36px]">
            <h2 className="text-shadow-brand max-w-[481px] text-[40px] font-semibold leading-[1.2] text-brand-strong sm:text-[58px] sm:leading-[71px]">
              Respondemos a tus preguntas
            </h2>
            <Faq />
          </div>
        </section>

        <div className="h-[45px]" aria-hidden />
      </main>
      <Footer />
    </>
  );
}
