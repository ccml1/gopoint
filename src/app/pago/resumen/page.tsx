import { Footer } from "@/components/Footer";
import { SimpleHeader } from "@/components/Header";

export const metadata = { title: "Resumen de compra · GoPoint" };

const facts = [
  { label: "Número", value: "002" },
  { label: "Cancha", value: "Deportop Sede Javier Prado, La Molina" },
  { label: "Método de pago", value: "Tarjeta de crédito" },
  { label: "Fecha", value: "15/03/2025 8:00pm" },
];

export default function ResumenPage() {
  return (
    <>
      <SimpleHeader label="Pago" />
      <main className="font-sf mx-auto max-w-[1441px] px-4 pb-[120px] pt-8 sm:px-6 lg:pl-[217px] lg:pr-[305px] lg:pt-[25px]">
        <h1 className="text-center text-[24px] font-[590] leading-[27px] lg:mr-[-88px]">¡Pago realizado con éxito!</h1>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/figma/pago/3c643.png" alt="" width={125} height={125} className="mx-auto mt-[19px] size-[125px] lg:ml-[401px]" />

        <h2 className="-mt-[22px] text-[20px] font-[590] leading-[22px]">Resumen </h2>
        <section className="mt-[12px] rounded-[20px] bg-[#f4f4f4] px-6 pb-[19px] pt-[11px] text-[16px] leading-[22px] sm:pl-[50px] sm:pr-[50px]">
          <dl>
            {facts.map((f) => (
              <div key={f.label} className="py-[2px] [&:not(:first-child)]:mt-[8px]">
                <dt className="font-[590]">{f.label}</dt>
                <dd className="mt-[3px]">{f.value}</dd>
              </div>
            ))}
          </dl>

          <table className="mt-[14px] w-full border-collapse text-left">
            <thead>
              <tr className="border-b-[1.5px] border-[#3f3f3f]">
                <th className="pb-[6px] font-[590]">Servicio</th>
                <th className="w-[194px] pb-[6px] text-center font-[590]">Horas</th>
                <th className="w-[194px] pb-[6px] text-right font-[590]">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b-[1.5px] border-[#3f3f3f]">
                <td className="py-[18px] pl-[12px]">Cancha Deportiva Futbol 7</td>
                <td className="tabular text-center font-[510]">1</td>
                <td className="tabular text-right">S/ 100.00</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <th className="pt-[8px] font-[590]">Comisión</th>
                <td />
                <td className="tabular pt-[8px] text-right">S/. 1.00</td>
              </tr>
              <tr>
                <th className="pt-[3px] font-[590]">Total</th>
                <td />
                <td className="tabular pt-[3px] text-right font-[590]">S/. 101.00</td>
              </tr>
            </tfoot>
          </table>
        </section>
      </main>
      <Footer />
    </>
  );
}
