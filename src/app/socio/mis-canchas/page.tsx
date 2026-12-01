import { IconEdit, IconPlus, IconXCircle } from "@/components/socio/icons";

type Court = {
  name: string;
  address: string;
  price: string;
  desc: string[];
  desc2?: string[];
  enabled: boolean;
};

const canchas: Court[] = [
  { name: "Cancha 1", address: "Av. Lima 123. La Molina", price: "S/. 80.00 - S/. 100 por hora", desc: ["Sintético", "Ilumicación", "Tienda"], enabled: true },
  { name: "Cancha 2", address: "Jiron Cusco 1314. Callao", price: "S/. 60.00 por hora", desc: ["Sintético", "Baño"], enabled: false },
  {
    name: "Cancha 3",
    address: "Abraham Valdelomar 111. Santa Anita",
    price: "S/. 100.00 - S/. 150 por hora",
    desc: ["Sintético", "Ilumicación", "Tienda", "Duchas"],
    desc2: ["Baño", "Cubierta", "Tribuna"],
    enabled: true,
  },
];

const btn =
  "flex h-[50px] w-full items-center justify-center gap-[12px] rounded-[6px] text-[20px] text-white transition-[filter,transform] hover:brightness-110 active:scale-[0.98] sm:w-[224px]";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="text-[18px] leading-[24px]">
      {items.map((d) => (
        <li key={d} className="flex gap-[10px]">
          <span aria-hidden>·</span>
          {d}
        </li>
      ))}
    </ul>
  );
}

export default function MisCanchasPage() {
  return (
    <div className="lg:pb-[60px] lg:pl-[46px] lg:pr-[68px] lg:pt-[32px]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[32px] font-medium leading-[48px] text-brand sm:text-[40px] lg:ml-[8px]">Mis canchas</h1>
        <button
          type="button"
          className="flex h-[52px] items-center gap-[10px] whitespace-nowrap rounded-[6px] bg-brand px-[20px] text-[20px] text-white transition-[filter,transform] hover:brightness-110 active:scale-[0.98] lg:w-[224px]"
        >
          <IconPlus size={18} />
          Agregar cancha
        </button>
      </div>

      <div className="mt-8 space-y-[22px] lg:mt-[52px]">
        {canchas.map((c) => (
          <article
            key={c.name}
            className="grid gap-6 rounded-[24px] border border-[#e3e3e3] bg-white px-6 py-5 shadow-[0_4px_4px_rgba(0,0,0,0.25)] md:min-h-[154px] md:grid-cols-[1fr_auto] lg:grid-cols-[480px_1fr_224px] lg:items-center lg:py-0 lg:pl-[28px] lg:pr-[24px]"
          >
            <div>
              <h2 className="text-[24px] font-semibold leading-[29px]">{c.name}</h2>
              <p className="mt-[10px] text-[18px] leading-[22px]">{c.address}</p>
              <p className="mt-[8px] text-[20px] font-semibold leading-[27px] sm:text-[22px]">{c.price}</p>
            </div>
            <div className={`w-fit lg:self-start lg:pt-[14px] ${c.desc2 ? "lg:-ml-[50px]" : "lg:ml-[78px]"}`}>
              <h3 className={`text-[24px] font-semibold leading-[29px] ${c.desc2 ? "text-center" : ""}`}>Descripción</h3>
              <div className={`mt-[4px] flex gap-[30px] ${c.desc2 ? "" : "pl-[12px]"}`}>
                <Bullets items={c.desc} />
                {c.desc2 && <Bullets items={c.desc2} />}
              </div>
            </div>
            <div className="flex flex-col gap-[18px] md:col-start-2 md:row-span-2 md:row-start-1 lg:col-start-3 lg:row-span-1">
              {c.enabled ? (
                <>
                  <button type="button" className={`${btn} bg-[#2b55e3]`}>
                    <IconEdit />
                    Editar
                  </button>
                  <button type="button" className={`${btn} bg-[#b30000]`}>
                    <IconXCircle />
                    Deshabilitar
                  </button>
                </>
              ) : (
                <button type="button" className={`${btn} bg-brand`}>
                  Habilitar
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
