import { CallToAction, FilterSelect, LevelBadge, SearchBox, greenBtn } from "@/components/community";
import { Header } from "@/components/Header";

export const metadata = { title: "Explorar Equipos · GoPoint" };

const Shield = () => (
  <svg width="40" height="44" viewBox="0 0 24 26" fill="none" aria-hidden>
    <path d="M12 2l9 3.4v6.4c0 5.6-3.8 10.4-9 12.2-5.2-1.8-9-6.6-9-12.2V5.4L12 2z" stroke="#000" strokeWidth="1.7" strokeLinejoin="round" />
  </svg>
);
const Star = () => (
  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.5 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.4l6.3-.9L12 2.8z" stroke="#000" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);
const Bell = () => (
  <svg width="44" height="46" viewBox="0 0 24 26" fill="none" aria-hidden>
    <path d="M6 18V11a6 6 0 0112 0v7l2 2H4l2-2z" stroke="#000" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M10 22.5a2 2 0 004 0" stroke="#000" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const teams = [
  { name: "Club Libertad", area: "Surco", level: "Avanzado", when: "Disponible hoy: 7:00pm - 10:00pm", sport: "Futbol 7", Icon: Shield },
  { name: "Real Callao", area: "Miraflores", level: "Intermedio", when: "Disponible hoy: 11:00am - 8:00pm", sport: "Futbol 11", Icon: Star },
  { name: "FC Usil", area: "La Molina", level: "Intermedio", when: "Disponible hoy: 10:00am - 3:00pm", sport: "Voley 7", Icon: Bell },
];

export default function EquiposPage() {
  return (
    <>
      <Header variant="user" active="/equipos" showName={false} />
      <main className="mx-auto grid max-w-[1441px] gap-12 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-[990px_1fr] lg:gap-0 lg:pl-[42px] lg:pr-[41px] lg:pt-[20px]">
        <section>
          <h1 className="text-[32px] font-medium leading-[49px] text-brand sm:text-[40px]">Explorar Equipos</h1>
          <SearchBox id="buscar-equipo" placeholder="Busca por nombre" className="mt-[18px]" />
          <div className="mt-[10px] grid grid-cols-2 gap-[12px] md:grid-cols-4">
            <FilterSelect id="deporte" label="Deporte" options={["Futbol 7", "Futbol 11", "Voley 7"]} />
            <FilterSelect id="nivel" label="Nivel de juego" options={["Principiante", "Intermedio", "Avanzado"]} />
            <FilterSelect id="horario" label="Horario" options={["Mañana", "Tarde", "Noche"]} />
            <FilterSelect id="zona" label="Zona" options={["Surco", "Miraflores", "La Molina"]} />
          </div>

          <ul className="mt-[50px] space-y-[18px] lg:mr-[28px]">
            {teams.map((t) => (
              <li
                key={t.name}
                className="grid grid-cols-[56px_1fr] items-center gap-x-4 gap-y-3 rounded-[4px] border border-black px-[14px] py-[10px] sm:grid-cols-[56px_190px_1fr] md:h-[90px] md:grid-cols-[56px_204px_250px_176px_184px] md:gap-x-0 md:py-0 md:pr-[30px]"
              >
                <span className="grid place-items-center">
                  <t.Icon />
                </span>
                <div className="md:pl-[32px]">
                  <p className="text-[22px] font-medium leading-[29px] sm:text-[24px]">{t.name}</p>
                  <p className="mt-[8px] text-[16px] leading-[20px]">{t.area}</p>
                </div>
                <div className="col-span-2 sm:col-span-1 md:pl-[48px]">
                  <LevelBadge level={t.level} />
                  <p className="mt-[6px] max-w-[207px] text-[16px] leading-[20px]">{t.when}</p>
                </div>
                <p className="text-[16px] md:text-center">{t.sport}</p>
                <button type="button" className={`${greenBtn} w-full sm:w-[184px]`}>
                  Retar
                </button>
              </li>
            ))}
          </ul>
        </section>

        <aside className="flex items-center justify-center border-t-2 border-[#bdbdbd] pt-12 lg:mb-[148px] lg:mt-[80px] lg:border-l-2 lg:border-t-0 lg:pb-[40px] lg:pt-0">
          <CallToAction question="¿Te gustaria participar en un versus?" href="/equipos/crear" />
        </aside>
      </main>
    </>
  );
}
