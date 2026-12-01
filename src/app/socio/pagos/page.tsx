import { IconCheckCircle, IconChevron, IconSearch, IconXFilled } from "@/components/socio/icons";

const resumen = [
  { label: "Pago efectivo", value: "S/300" },
  { label: "Yape / Plin", value: "S/550" },
  { label: "Tarjetas", value: "S/250" },
];

const pagos = [
  { estado: "Pago completo", tone: "text-brand-btn", cancha: "Cancha 1", cliente: "Anthony Rodriguez", pago: "S/ 100" },
  { estado: "Pendiente", tone: "text-[#e2c21f]", cancha: "Cancha 2", cliente: "Manuel Prado", pago: "S/ 60" },
  { estado: "Cancelado", tone: "text-[#e5262b]", cancha: "Cancha 3", cliente: "Alfredo Salas", pago: "S/ 80" },
  { estado: "Pago completo", tone: "text-brand-btn", cancha: "Cancha 1", cliente: "Marcelo Valdez", pago: "S/ 100" },
];

const control =
  "h-[44px] w-full rounded-[6px] border border-[#5f5f5f] bg-white pl-[14px] text-[18px] outline-none transition-shadow focus:border-brand focus:shadow-[0_0_0_3px_rgba(22,116,3,0.15)] sm:text-[20px]";

export default function PagosPage() {
  return (
    <div className="lg:pb-[60px] lg:pl-[66px] lg:pr-[78px] lg:pt-[32px]">
      <h1 className="text-[32px] font-bold leading-[48px] text-brand sm:text-[40px] lg:ml-[2px]">Pagos</h1>

      <div className="mt-4 grid gap-6 sm:grid-cols-3 lg:ml-[86px] lg:mt-[18px] lg:grid-cols-[272px_272px_272px] lg:gap-x-[82px]">
        {resumen.map((r) => (
          <div key={r.label} className="flex h-[106px] flex-col items-center justify-center rounded-[6px] border border-[#e3e3e3] shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
            <p className="text-[18px] sm:text-[20px]">{r.label}</p>
            <p className="tabular text-[30px] font-medium leading-[36px] sm:text-[32px]">{r.value}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-[32px] font-medium leading-[48px] text-brand sm:text-[40px] lg:ml-[2px] lg:mt-[36px]">Pagos realizados</h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:mt-[34px] lg:grid-cols-[262px_262px_262px] lg:gap-x-[58px]">
        {[
          { id: "estado", label: "Estado", opts: ["Estado", "Pago completo", "Pendiente", "Cancelado"] },
          { id: "fecha", label: "Fecha", opts: ["Fecha", "03/04/2025"] },
        ].map((f) => (
          <div key={f.id} className="relative">
            <label htmlFor={f.id} className="sr-only">{f.label}</label>
            <select id={f.id} className={`${control} appearance-none`}>
              {f.opts.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <IconChevron size={26} className="pointer-events-none absolute right-[12px] top-1/2 -translate-y-1/2" />
          </div>
        ))}
        <div className="relative">
          <label htmlFor="buscar-pago" className="sr-only">Buscar</label>
          <input id="buscar-pago" placeholder="Buscar" className={`${control} pr-10 placeholder:text-black`} />
          <IconSearch size={20} className="pointer-events-none absolute right-[14px] top-1/2 -translate-y-1/2" />
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:mt-[38px] lg:grid-cols-[250px_250px_250px_250px] lg:gap-x-[44px]">
        {pagos.map((p, i) => (
          <article key={i} className="flex h-[302px] flex-col rounded-[24px] border border-[#e3e3e3] px-[28px] pb-[18px] pt-[14px] shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
            <p className={`flex items-center gap-[8px] text-[16px] ${p.tone}`}>
              {p.estado === "Cancelado" ? <IconXFilled /> : <IconCheckCircle />}
              {p.estado}
            </p>
            <dl className="mt-[10px] space-y-[6px] pl-[16px] text-[16px] leading-[20px]">
              <div><dt>Fecha:</dt><dd className="tabular font-bold">03/04/2025</dd></div>
              <div><dt>Cancha:</dt><dd className="font-bold">{p.cancha}</dd></div>
              <div><dt>Cliente:</dt><dd className="font-bold">{p.cliente}</dd></div>
              <div><dt>Pago:</dt><dd className="tabular font-bold">{p.pago}</dd></div>
            </dl>
            <button type="button" className="mt-auto h-[38px] rounded-[6px] bg-brand text-[18px] text-white transition-[filter,transform] hover:brightness-110 active:scale-[0.98]">
              Ver detalle
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
