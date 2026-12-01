import Image from "next/image";
import { Header } from "@/components/Header";

export const metadata = { title: "¿Quienes somos? · GoPoint" };

// Foto tomada del render del prototipo (provisional hasta exportar el asset original desde Figma).
const PHOTO = "/figma/quienes/balon.png";

function Photo({ backdrop }: { backdrop: "left" | "right" }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <div
        aria-hidden
        className={`absolute rounded-[24px] bg-brand ${
          backdrop === "left" ? "-bottom-[27px] -left-[48px] h-[99%] w-[104%]" : "-bottom-[40px] -right-[41px] h-[99%] w-[104.5%]"
        }`}
      />
      <Image src={PHOTO} alt="Balón de fútbol entrando en el arco" fill sizes="(min-width:1024px) 420px, 80vw" className="relative object-cover" />
    </div>
  );
}

export default function QuienesSomosPage() {
  return (
    <>
      <Header variant="user" nav={false} hideHostLink />
      <main className="mx-auto max-w-[1441px] overflow-hidden px-6 pb-[117px] sm:px-10 lg:px-0">
        <section className="pt-12 lg:pl-[185px] lg:pr-[290px] lg:pt-[102px]">
          <h1 className="text-[40px] font-semibold leading-[1.2] text-brand-strong sm:text-[58px]">¿Quienes somos?</h1>
          <div className="mt-8 space-y-[22px] text-[18px] font-medium leading-[29px] sm:text-[24px] lg:mt-[54px] lg:max-w-[966px]">
            <p>
              Somos una plataforma diseñada para que los deportistas puedan reservar una cancha de una manera rápido,
              sencilla y segura.
            </p>
            <p>
              En GoPoint, creemos en el poder del deporte para conectar personas, fomentar un estilo de vida saludable y
              crear experiencias inolvidables.
            </p>
          </div>
        </section>

        <section className="mt-16 grid items-center gap-14 lg:mt-[133px] lg:grid-cols-[420px_404px] lg:gap-[116px] lg:pl-[233px]">
          <Photo backdrop="left" />
          <div className="lg:-mt-[60px]">
            <h2 className="text-[28px] font-semibold text-brand sm:text-[36px]">Nuestro Proposito</h2>
            <p className="mt-6 text-[18px] font-medium leading-[29px] sm:text-[24px] lg:mt-[52px]">
              Transformar un día común en una experiencia deportiva inolvidable, conectando a las personas a través del
              juego y la pasión por el deporte.
            </p>
          </div>
        </section>

        <section className="mt-20 grid items-start gap-14 lg:mt-[18px] lg:grid-cols-[568px_420px] lg:gap-[72px] lg:pl-[146px]">
          <div className="order-2 lg:order-1 lg:pt-[85px]">
            <h2 className="text-[28px] font-semibold text-brand sm:text-[36px]">Nuestra Vision</h2>
            <p className="mt-6 text-[18px] font-medium leading-[29px] sm:text-[24px] lg:ml-[46px] lg:mt-[24px]">
              Ser la primera opción en reservas deportivas, conectando jugadores con las mejores canchas y promoviendo un
              estilo de vida saludable a través del deporte. Queremos hacer que jugar sea más simple, divertido y sin
              complicaciones.
            </p>
          </div>
          <div className="order-1 lg:order-2 lg:ml-[46px]">
            <Photo backdrop="right" />
          </div>
        </section>
      </main>
    </>
  );
}
