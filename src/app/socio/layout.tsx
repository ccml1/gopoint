import { Sidebar } from "@/components/socio/Sidebar";

export const metadata = { title: "Panel del socio · GoPoint" };

// Panel del Socio: barra lateral blanca (118px) + tarjeta blanca redondeada sobre fondo gris.
export default function SocioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-[#e9e9e9] md:flex">
      <Sidebar />
      <div className="mx-auto w-full max-w-[1322px] p-3 md:py-[18px] md:pl-[20px] md:pr-[18px]">
        <main className="min-h-[calc(100dvh-36px)] rounded-[24px] bg-white px-4 pb-10 pt-6 sm:px-8 md:rounded-[32px] lg:min-h-[776px] lg:p-0">
          {children}
        </main>
      </div>
    </div>
  );
}
