import Link from "next/link";
import { FilterSelect, LevelBadge, SearchBox, greenBtn } from "@/components/community";
import { Header } from "@/components/Header";
import { user } from "@/lib/data";

export const metadata = { title: "Explorar Torneos · GoPoint" };

const torneos = [
  { name: "Torneo 1", address: "Abraham Valdelomar 111. Santa Anita", level: "Avanzado", when: "Disponible hoy: 4:00pm - 10:00pm", prize: "S/ 2000.00" },
  { name: "Torneo 2", address: "Abraham Valdelomar 111. Santa Anita", level: "Intermedio", when: "Disponible hoy: 2:00pm - 8:00pm", prize: "S/ 1000.00" },
  { name: "Torneo 3", address: "Jiron Cusco 1314. Callao", level: "Intermedio", when: "Disponible hoy: 5:00pm - 10:00pm", prize: "S/ 800.00" },
];

const ranking = [
  { n: "#01", team: "Equipo Rayo", pts: "45 PTS", tone: "text-[#ece64a]" },
  { n: "#02", team: "Equipo Titanes", pts: "41 PTS", tone: "text-[#b9b9b9]" },
  { n: "#03", team: "Equipo Vanguardia", pts: "40 PTS", tone: "text-[#e5961d]" },
  { n: "#04", team: "Los Invencibles", pts: "35 PTS", tone: "" },
  { n: "#05", team: "Equipo Fénix", pts: "34 PTS", tone: "" },
  { n: "#06", team: "Equipo Centinelas", pts: "32 PTS", tone: "" },
  { n: "#07", team: "Los Dragones", pts: "28 PTS", tone: "" },
];

export default function TorneosPage() {
  return (
    <>
      <Header variant="user" active="/torneos" showName={false} />
      <main className="mx-auto grid max-w-[1441px] gap-12 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-[1012px_1fr] lg:gap-0 lg:pl-[48px] lg:pr-[29px] lg:pt-[34px]">
        <section className="lg:pr-[46px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-[32px] font-medium leading-[49px] text-brand sm:text-[40px] lg:ml-[31px]">Explorar Torneos</h1>
            <Link href="/torneos/crear" className={`${greenBtn} h-[52px] w-[186px] lg:mr-[-8px]`}>
              Crear torneo
            </Link>
          </div>
          <SearchBox id="buscar-torneo" placeholder="Busca por nombre" className="mt-[28px] [&_input]:placeholder:text-black" />
          <div className="mt-[10px] grid grid-cols-3 gap-[12px] md:grid-cols-[240px_240px_240px] md:gap-x-[36px] md:[&>*:nth-child(3)]:ml-[16px]">
            <FilterSelect id="nivel" label="Nivel de juego" options={["Principiante", "Intermedio", "Avanzado"]} />
            <FilterSelect id="dia" label="Hoy" options={["Mañana", "Esta semana"]} />
            <FilterSelect id="premio" label="Prize Pool" options={["Mayor a S/ 1000", "Menor a S/ 1000"]} />
          </div>

          <ul className="mt-[34px] space-y-[18px]">
            {torneos.map((t) => (
              <li
                key={t.name}
                className="grid grid-cols-[56px_1fr] items-center gap-x-4 gap-y-3 rounded-[4px] border border-black px-[14px] py-[10px] md:h-[90px] md:grid-cols-[70px_316px_300px_1fr_134px] md:gap-x-0 md:py-0 md:pr-[8px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={user.avatar} alt="" width={70} height={70} className="size-[56px] rounded-full object-cover md:size-[70px]" />
                <div className="md:pl-[35px]">
                  <p className="text-[22px] font-medium leading-[29px] sm:text-[24px]">{t.name}</p>
                  <p className="mt-[4px] text-[14px] leading-[17px]">{t.address}</p>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <LevelBadge level={t.level} />
                  <p className="mt-[6px] text-[16px] leading-[20px] md:whitespace-nowrap">{t.when}</p>
                </div>
                <div className="text-center text-[16px] leading-[25px]">
                  <p>Prize Pool</p>
                  <p className="tabular">{t.prize}</p>
                </div>
                <button type="button" className={`${greenBtn} w-full md:w-[134px]`}>
                  Unirme
                </button>
              </li>
            ))}
          </ul>
        </section>

        <aside className="border-t-2 border-[#bdbdbd] pt-10 lg:border-l-2 lg:border-t-0 lg:pl-[22px] lg:pt-0">
          <h2 className="mx-auto max-w-[281px] text-center text-[28px] font-medium leading-[44px] text-brand sm:text-[32px] lg:-mt-[16px]">
            Ranking de equipos
          </h2>
          <ol className="mx-auto mt-[12px] max-w-[328px] space-y-[2px] overflow-hidden rounded-[16px] bg-[#f1f1f1] shadow-[0_4px_8px_rgba(0,0,0,0.12)]">
            {ranking.map((r) => (
              <li key={r.n} className="grid h-[68px] grid-cols-[66px_1fr_auto] items-center bg-white pl-[18px] pr-[18px] text-[20px] leading-[24px]">
                <span className="tabular text-brand">{r.n}</span>
                <span className="max-w-[110px]">{r.team}</span>
                <span className={`tabular ${r.tone}`}>{r.pts}</span>
              </li>
            ))}
          </ol>
        </aside>
      </main>
    </>
  );
}
