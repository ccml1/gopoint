import { Footer } from "@/components/Footer";
import { SimpleHeader } from "@/components/Header";
import { PaymentForm } from "./PaymentForm";

export const metadata = { title: "Pago · GoPoint" };

export default function PagoPage() {
  return (
    <div className="bg-[#fcfcfc]">
      <SimpleHeader label="Pago" />
      <main className="mx-auto flex max-w-[1441px] flex-col-reverse gap-10 px-4 pb-[96px] pt-8 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:gap-0 lg:pb-[96px] lg:pl-[110px] lg:pr-[31px] lg:pt-[44px]">
        <PaymentForm />

        <section
          aria-labelledby="resumen"
          className="w-full overflow-hidden rounded-[16px] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)] lg:h-[488px] lg:w-[556px]"
        >
          <h2 id="resumen" className="px-[10px] pt-[5px] text-[28px] font-semibold leading-[39px] sm:text-[32px]">
            Resumen de compra
          </h2>
          <div className="mt-[23px] border-t border-black/40" />
          <div className="flex items-center justify-between gap-4 pl-[10px] pr-[14px] pt-[23px]">
            <div>
              <p className="max-w-[302px] text-[20px] leading-[29px] sm:text-[24px]">Deportop Sede Javier Prado, La Molina</p>
              <p className="tabular mt-[4px] flex gap-[16px] text-[20px] font-medium sm:text-[24px]">
                <span>15/03/2025</span>
                <span>08:00 pm</span>
              </p>
            </div>
            <p className="tabular shrink-0 text-[26px] sm:text-[32px]">S/ 100.00</p>
          </div>
          <div className="flex items-center justify-between gap-4 pl-[12px] pr-[14px] pt-[57px]">
            <p className="text-[20px] sm:text-[24px]">Comisón Online</p>
            <p className="tabular text-[26px] sm:text-[32px]">S/ 1.00</p>
          </div>
          <div className="mt-[34px] border-t border-black/40" />
          <div className="flex items-center justify-between gap-4 pb-8 pl-[16px] pr-[14px] pt-[34px]">
            <p className="text-[32px] font-bold sm:text-[40px]">Total</p>
            <p className="tabular text-[32px] sm:text-[40px]">S/ 101.00</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
