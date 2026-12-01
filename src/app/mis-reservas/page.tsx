import Link from "next/link";
import { Header } from "@/components/Header";

export const metadata = { title: "Mis Reservas · GoPoint" };

const rows = [
  { n: "#002", dir: "Deportop Sede Javier Prado, La Molina", turno: "Noche", horario: "9:00 pm - 10:00 pm", tarifa: "$1050" },
  { n: "#002", dir: "Deportop Sede Javier Prado, La Molina", turno: "Noche", horario: "9:00 pm - 10:00 pm", tarifa: "$1050" },
];

function Eye() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M15.58 12A3.58 3.58 0 1 1 12 8.42 3.576 3.576 0 0 1 15.58 12Z" stroke="#f2994a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 20.27c3.53 0 6.82-2.08 9.11-5.68.9-1.41.9-3.78 0-5.19-2.29-3.6-5.58-5.68-9.11-5.68S5.18 5.8 2.89 9.4c-.9 1.41-.9 3.78 0 5.19 2.29 3.6 5.58 5.68 9.11 5.68Z" stroke="#f2994a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Pantallas "Mis Reservas" y "Mis Reservas 2" (?menu=abierto).
export default async function MisReservasPage({ searchParams }: { searchParams: Promise<{ menu?: string }> }) {
  const { menu } = await searchParams;
  return (
    <>
      <Header variant="user" nav={false} hideHostLink menuOpen={menu === "abierto"} key={menu ?? "base"} />
      <main className="mx-auto max-w-[1441px] px-4 pb-24 pt-8 sm:px-6 lg:px-[109px] lg:pt-[42px]">
        <h1 className="text-[30px] font-semibold leading-[44px] text-brand sm:text-[36px] lg:ml-[65px]">Mis Reservas</h1>

        <form role="search" action="/mis-reservas" className="mt-[29px] flex h-[59px] w-full max-w-[909px] items-center rounded-[32px] bg-white shadow-[0_4px_4px_rgba(0,0,0,0.25)] lg:ml-[65px]">
          <label htmlFor="q" className="sr-only">
            Nombre de Cancha
          </label>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden className="ml-[20px] shrink-0">
            <circle cx="11" cy="11" r="7" stroke="#979797" strokeWidth="2" />
            <path d="M20 20l-4-4" stroke="#979797" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input id="q" name="q" placeholder="Nombre de Cancha" className="ml-[16px] h-full min-w-0 flex-1 bg-transparent text-[18px] outline-none placeholder:text-placeholder sm:text-[24px]" />
          <button
            type="submit"
            className="flex h-full shrink-0 items-center gap-[8px] rounded-[32px] bg-brand-btn px-[22px] text-[18px] font-bold text-white transition-[filter] hover:brightness-110 sm:w-[175px] sm:justify-center sm:text-[24px]"
          >
            Buscar
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>

        <div className="mt-[86px] overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-center text-[14px]">
            <thead>
              <tr className="font-bold">
                <th className="w-[240px] pb-[16px] pl-[69px] font-bold">Nº Cancha</th>
                <th className="w-[192px] pb-[16px] font-bold">Direccion</th>
                <th className="w-[182px] pb-[16px] font-bold">Turno</th>
                <th className="w-[156px] pb-[16px] font-bold">Horario</th>
                <th className="w-[90px] pb-[16px] font-bold">Tarifa</th>
                <th className="pb-[16px] font-bold">Acción</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className={i === 0 ? "bg-[#f7f6fe]" : ""}>
                  <td className="tabular h-[58px] pl-[69px]">{r.n}</td>
                  <td className="px-2 text-left text-[10px] leading-[13px]">{r.dir}</td>
                  <td>{r.turno}</td>
                  <td className="tabular">{r.horario}</td>
                  <td className="tabular">{r.tarifa}</td>
                  <td>
                    <Link href="/pago/resumen" className="inline-flex min-h-[40px] items-center gap-[12px] rounded-full px-3 transition-colors hover:bg-black/5">
                      <Eye />
                      Ver Detalles
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
