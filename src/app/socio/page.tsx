import { IconCalendar, IconMoney, IconXCircle } from "@/components/socio/icons";

const weekdays = ["Lun.", "Mar.", "Mie.", "Jue.", "Vie.", "Sab.", "Dom."];
const bars = [
  { m: "Abril", h: 64 },
  { m: "Mayo", h: 118 },
  { m: "Junio", h: 102 },
  { m: "Julio", h: 90 },
];
const latest = [
  { n: "Anthony Rodriguez", hora: "08 : 30 a.m.", estado: "Confirmado" },
  { n: "Fernando Peredes", hora: "01 : 00 p.m.", estado: "Pendiente" },
  { n: "Matias Olivera", hora: "05 : 30 p.m.", estado: "Confirmado" },
];

const card = "rounded-[24px] border border-[#e3e3e3] bg-white shadow-[0_4px_4px_rgba(0,0,0,0.25)]";

function Stat({ icon, label, value, small }: { icon?: React.ReactNode; label: string; value: string; small?: boolean }) {
  return (
    <div className={`${card} relative flex h-[156px] flex-col items-center justify-center px-6 text-center`}>
      {icon && <span className="absolute left-[44px] top-[22px]">{icon}</span>}
      <p className="mt-[14px] max-w-[190px] text-[18px] leading-[22px] sm:text-[20px]">{label}</p>
      <p className={`tabular mt-[6px] leading-none ${small ? "text-[30px] sm:text-[32px]" : "text-[36px] sm:text-[40px]"}`}>{value}</p>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="lg:pb-[40px] lg:pl-[90px] lg:pr-[84px] lg:pt-[20px]">
      <h1 className="text-[32px] font-bold leading-[48px] text-brand sm:text-[40px]">Dashboard</h1>

      <div className="mt-6 grid gap-[30px] lg:mt-[34px] lg:grid-cols-[530px_532px] lg:gap-x-[46px] lg:pl-[2px]">
        {/* Columna izquierda */}
        <div className="grid gap-[30px]">
          <div className="grid gap-[30px] sm:grid-cols-2">
            <Stat icon={<IconCalendar size={22} />} label="Reservas de hoy" value="7" />
            <Stat icon={<IconMoney size={22} />} label="Ingresos de hoy" value="S/ 665.00" small />
          </div>
          <section className={`${card} h-[234px] px-[20px] pt-[16px]`} aria-labelledby="cal">
            <h2 id="cal" className="text-[20px]">Calendario de reservas</h2>
            <div className="mt-[18px] grid grid-cols-7 text-center text-[10px] text-black/50">
              {weekdays.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <div className="mt-[10px] grid grid-cols-7 gap-y-[9px] text-center text-[10px] text-black/80">
              {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                <span key={d} style={d === 1 ? { gridColumnStart: 2 } : undefined} className="grid place-items-center">
                  <span
                    className={`grid h-[18px] min-w-[34px] place-items-center rounded-[4px] ${
                      d === 3 ? "bg-brand text-white" : d < 3 ? "text-placeholder" : ""
                    }`}
                  >
                    {d}
                  </span>
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Columna derecha */}
        <div className="grid gap-[30px] lg:pl-[8px]">
          <div className="grid gap-[24px] sm:grid-cols-2">
            <Stat label="Total de reservas al mes" value="20" />
            <Stat icon={<IconXCircle size={22} className="fill-black text-white" />} label="Cancelaciones del mes" value="1" />
          </div>
          <section className={`${card} -ml-[8px] h-[234px] px-[40px] pt-[16px]`} aria-labelledby="stats">
            <h2 id="stats" className="text-[20px]">Estadistica</h2>
            <div className="relative mt-[12px] h-[160px]" role="img" aria-label="Ingresos por mes: Abril, Mayo, Junio y Julio">
              <div className="absolute bottom-[20px] left-[38px] top-[4px] w-px bg-black" />
              <div className="absolute bottom-[20px] left-[38px] right-[14px] h-px bg-black" />
              <span className="absolute left-[34px] top-0 size-0 border-x-[4px] border-b-[7px] border-x-transparent border-b-black" />
              <span className="absolute bottom-[16px] right-[8px] size-0 border-y-[4px] border-l-[7px] border-y-transparent border-l-black" />
              {["s/4,000", "s/3,000", "s/2,000", "s/1,000"].map((l, i) => (
                <div key={l} className="absolute left-0 right-[14px] flex items-center" style={{ top: 26 + i * 28 }}>
                  <span className="w-[36px] text-[7px] text-black/70">{l}</span>
                  <span className="ml-[2px] h-px flex-1 bg-[#ececec]" />
                </div>
              ))}
              <div className="absolute bottom-[20px] left-[62px] right-[40px] flex items-end justify-between">
                {bars.map((b) => (
                  <div key={b.m} className="flex w-[40px] flex-col items-center">
                    <span
                      className="w-[14px] rounded-t-[3px] bg-gradient-to-b from-[#24a10a] to-brand"
                      style={{ height: b.h }}
                    />
                  </div>
                ))}
              </div>
              <div className="absolute bottom-0 left-[62px] right-[40px] flex justify-between text-[10px]">
                {bars.map((b) => (
                  <span key={b.m} className="w-[40px] text-center">
                    {b.m}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto lg:-ml-[8px] lg:mr-[-14px] lg:mt-[22px]">
        <table className="w-full min-w-[760px] border-collapse text-[18px] sm:text-[20px]">
          <thead>
            <tr className="border-b border-[#cfcfcf]">
              <th className="pb-[4px] text-left font-normal">Ultimas reservas</th>
              <th className="pb-[4px] font-normal">Cancha</th>
              <th className="pb-[4px] font-normal">Fecha</th>
              <th className="pb-[4px] font-normal">Hora</th>
              <th className="pb-[4px] font-normal">Estado</th>
            </tr>
          </thead>
          <tbody>
            {latest.map((r) => (
              <tr key={r.n} className="border-b border-[#cfcfcf]">
                <td className="h-[48px] pt-[6px]">{r.n}</td>
                <td className="text-center">Cancha 1</td>
                <td className="tabular text-center">03 / 04 / 2025</td>
                <td className="tabular text-center">{r.hora}</td>
                <td className={`text-center ${r.estado === "Pendiente" ? "text-[#c8a83c]" : "text-brand-btn"}`}>{r.estado}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
