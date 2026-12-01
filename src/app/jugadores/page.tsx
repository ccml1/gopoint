import { CallToAction, FilterSelect, LevelBadge, SearchBox, greenBtn } from "@/components/community";
import { Header } from "@/components/Header";
import { user } from "@/lib/data";

export const metadata = { title: "Explorar Jugadores · GoPoint" };

const players = [
  { name: "Juan Perez", pos: "Delantero", level: "Avanzado", when: "Disponible hoy: 7:00pm - 10:00pm", zone: "La Molina" },
  { name: "Esteban Torres", pos: "Arquero", level: "Intermedio", when: "Disponible hoy: 11:00am - 8:00pm", zone: "Callao" },
  { name: "Esteban Torres", pos: "Defensa", level: "Intermedio", when: "Disponible hoy: 10:00am - 3:00pm", zone: "Santa Anita" },
];

export default function JugadoresPage() {
  return (
    <>
      <Header variant="user" active="/jugadores" showName={false} />
      <main className="mx-auto grid max-w-[1441px] gap-12 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-[990px_1fr] lg:gap-0 lg:pl-[42px] lg:pr-[41px] lg:pt-[34px]">
        <section>
          <h1 className="text-[32px] font-medium leading-[49px] text-brand sm:text-[40px]">Explorar Jugadores</h1>
          <SearchBox id="buscar-jugador" placeholder="Busca por nombre, posicion, nivel ...." className="mt-[18px]" />
          <div className="mt-[10px] grid grid-cols-2 gap-[12px] md:grid-cols-4">
            <FilterSelect id="deporte" label="Deporte" options={["Futbol", "Voley", "Basquet"]} />
            <FilterSelect id="nivel" label="Nivel de juego" options={["Principiante", "Intermedio", "Avanzado"]} />
            <FilterSelect id="horario" label="Horario" options={["Mañana", "Tarde", "Noche"]} />
            <FilterSelect id="zona" label="Zona" options={["La Molina", "Callao", "Santa Anita"]} />
          </div>

          <ul className="mt-[36px] space-y-[18px] lg:mr-[28px]">
            {players.map((p, i) => (
              <li
                key={i}
                className="grid grid-cols-[56px_1fr] items-center gap-x-4 gap-y-3 rounded-[4px] border border-black px-[14px] py-[10px] sm:grid-cols-[70px_190px_1fr] md:h-[90px] md:grid-cols-[70px_204px_230px_196px_184px] md:gap-x-0 md:py-0 md:pr-[30px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={user.avatar} alt="" width={70} height={70} className="size-[56px] rounded-full object-cover sm:size-[70px]" />
                <div className="md:pl-[34px]">
                  <p className="text-[22px] font-medium leading-[29px] sm:text-[24px]">{p.name}</p>
                  <p className="mt-[6px] text-[16px] leading-[20px]">{p.pos}</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <LevelBadge level={p.level} />
                  <p className="mt-[6px] max-w-[207px] text-[16px] leading-[20px]">{p.when}</p>
                </div>
                <p className="text-[16px] md:text-center">{p.zone}</p>
                <button type="button" className={`${greenBtn} w-full sm:w-[184px]`}>
                  Invitar al juego
                </button>
              </li>
            ))}
          </ul>
        </section>

        <aside className="flex items-center justify-center border-t-2 border-[#bdbdbd] pt-12 lg:mb-[148px] lg:mt-[66px] lg:border-l-2 lg:border-t-0 lg:pb-[30px] lg:pt-0">
          <CallToAction question="¿Estás disponible para unirte a un juego?" href="/disponibilidad" />
        </aside>
      </main>
    </>
  );
}
