import { IconChevron, IconPlus, IconSearch } from "@/components/socio/icons";

const hours = ["08 : 00", "09 : 00", "10 : 00", "11 : 00", "12 : 00"];
type Slot = { who: string; time: string; tone: string } | null;
// [hora][cancha]
const grid: Slot[][] = [
  [{ who: "Anthony Rodriguez", time: "08:00 - 09:00 a.m.", tone: "bg-[#d6fbcf]" }, null, null],
  [{ who: "Anthony Rodriguez", time: "08:00 - 09:00 a.m.", tone: "bg-[#d6fbcf]" }, null, null],
  [null, { who: "Felipe Caceres", time: "10:00 - 11:00 a.m.", tone: "bg-[#fdf3c2]" }, null],
  [null, { who: "Felipe Caceres", time: "10:00 - 11:00 a.m.", tone: "bg-[#fdf3c2]" }, null],
  [null, null, { who: "Bryan Angulo", time: "12:00 - 01:00 p.m.", tone: "bg-[#fbc5c5]" }],
];

const control =
  "h-[34px] rounded-[6px] border border-[#8a8a8a] bg-white pl-[14px] text-[16px] outline-none transition-shadow focus:border-brand focus:shadow-[0_0_0_3px_rgba(22,116,3,0.15)]";

export default function ReservasSocioPage() {
  return (
    <div className="lg:pb-[60px] lg:pl-[148px] lg:pr-[150px] lg:pt-[32px]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[32px] font-bold leading-[48px] text-brand sm:text-[40px]">Reservas</h1>
        <button
          type="button"
          className="flex h-[54px] items-center gap-[10px] rounded-[6px] bg-brand px-[24px] text-[20px] font-medium text-white transition-[filter,transform] hover:brightness-110 active:scale-[0.98] lg:mt-[10px] lg:w-[226px]"
        >
          <IconPlus />
          Nueva reserva
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-[46px] gap-y-3 lg:mt-[12px]">
        <div className="relative">
          <label htmlFor="cancha" className="sr-only">Cancha</label>
          <select id="cancha" className={`${control} w-[168px] appearance-none`}>
            <option>Todos</option>
            <option>Cancha 1</option>
            <option>Cancha 2</option>
            <option>Cancha 3</option>
          </select>
          <IconChevron size={18} className="pointer-events-none absolute right-[10px] top-1/2 -translate-y-1/2" />
        </div>
        <div className="relative">
          <label htmlFor="fecha" className="sr-only">Fecha</label>
          <select id="fecha" className={`${control} w-[168px] appearance-none`}>
            <option>03/04/2025</option>
            <option>04/04/2025</option>
          </select>
          <IconChevron size={18} className="pointer-events-none absolute right-[10px] top-1/2 -translate-y-1/2" />
        </div>
        <div className="relative">
          <label htmlFor="buscar" className="sr-only">Buscar</label>
          <input id="buscar" placeholder="Buscar" className={`${control} w-[168px] pr-9 placeholder:text-black`} />
          <IconSearch size={16} className="pointer-events-none absolute right-[10px] top-1/2 -translate-y-1/2" />
        </div>
      </div>

      <div className="mt-6 overflow-x-auto lg:mt-[38px]">
        <table className="w-full min-w-[760px] border-separate border-spacing-0 overflow-hidden rounded-[10px] border border-[#d9d9d9] text-center">
          <thead>
            <tr className="text-[20px]">
              <th className="h-[56px] w-[152px] border-b border-r border-[#d9d9d9] font-normal">Hora</th>
              {["Cancha 1", "Cancha 2", "Cancha 3"].map((c, i) => (
                <th key={c} className={`border-b border-[#d9d9d9] font-normal ${i < 2 ? "border-r" : ""}`}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {hours.map((h, r) => (
              <tr key={h}>
                <td className={`tabular h-[90px] border-r border-[#d9d9d9] text-[24px] font-medium ${r < 4 ? "border-b" : ""}`}>{h}</td>
                {grid[r].map((slot, c) => (
                  <td
                    key={c}
                    className={`relative border-[#d9d9d9] ${r < 4 ? "border-b" : ""} ${c < 2 ? "border-r" : ""} ${slot?.tone ?? ""}`}
                  >
                    {slot && (
                      <button type="button" className="absolute inset-0 flex flex-col items-center justify-center transition-[filter] hover:brightness-95">
                        <span className="absolute left-[8px] top-[6px] text-[9px]">Jue. 03 de Abril</span>
                        <span className="text-[10px]">{slot.time}</span>
                        <span className="mt-[4px] text-[16px] font-bold">{slot.who}</span>
                      </button>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
