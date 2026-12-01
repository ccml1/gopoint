import { CalendarCheck, HeartHandshake, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { PageShell } from "@/components/site/PageShell";
import { ButtonLink } from "@/components/ui/Button";
import { PHOTOS } from "@/lib/data";

export const metadata = { title: "¿Quiénes somos?" };

const values = [
  { Icon: CalendarCheck, t: "Reservar sin llamar", d: "Disponibilidad real por hora y pago en línea con tarjeta, Yape o Plin." },
  { Icon: ShieldCheck, t: "Confianza con evidencia", d: "Fotos, reseñas de jugadores y políticas claras antes de pagar." },
  { Icon: HeartHandshake, t: "Comunidad", d: "Completa tu partido, arma un equipo o inscríbete en un torneo." },
];

export default function QuienesSomosPage() {
  return (
    <PageShell>
      <main>
        <section className="mx-auto grid max-w-[1120px] items-center gap-10 px-6 py-12 md:px-10 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="font-semibold text-brand">¿Quiénes somos?</p>
            <h1 className="mt-3 text-[40px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[56px]">
              Hacemos que jugar sea más simple
            </h1>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink-2">
              GoPoint es una plataforma para que los deportistas reserven una cancha de manera rápida, sencilla y segura. Creemos en el poder del deporte
              para conectar personas, fomentar un estilo de vida saludable y crear experiencias inolvidables.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/">Explorar canchas</ButtonLink>
              <ButtonLink href="/registro?rol=socio" variant="outline">
                Pon tu cancha en GoPoint
              </ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-surface-3 lg:aspect-square">
            <Image src={PHOTOS.noche} alt="Jugadores en una cancha sintética de noche" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </section>

        <section className="border-y border-line-soft bg-surface-2">
          <div className="mx-auto grid max-w-[1120px] gap-10 px-6 py-14 md:grid-cols-3 md:px-10">
            {values.map(({ Icon, t, d }) => (
              <div key={t}>
                <Icon className="size-8 text-brand" strokeWidth={1.6} />
                <h2 className="mt-4 text-lg font-semibold">{t}</h2>
                <p className="mt-1 text-ink-2">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1120px] space-y-16 px-6 py-16 md:px-10 lg:py-24">
          {[
            {
              t: "Nuestro propósito",
              d: "Transformar un día común en una experiencia deportiva inolvidable, conectando a las personas a través del juego y la pasión por el deporte.",
              img: PHOTOS.balon,
            },
            {
              t: "Nuestra visión",
              d: "Ser la primera opción en reservas deportivas, conectando jugadores con las mejores canchas y promoviendo un estilo de vida saludable a través del deporte. Queremos que jugar sea más simple, divertido y sin complicaciones.",
              img: PHOTOS.atardecer,
            },
          ].map((b, i) => (
            <div key={b.t} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <div className={`relative aspect-[4/3] overflow-hidden rounded-3xl bg-surface-3 ${i % 2 ? "md:order-2" : ""}`}>
                <Image src={b.img} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div>
                <h2 className="text-[32px] font-bold tracking-[-0.025em]">{b.t}</h2>
                <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-ink-2">{b.d}</p>
              </div>
            </div>
          ))}
        </section>
      </main>
    </PageShell>
  );
}
