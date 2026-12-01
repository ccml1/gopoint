import { SocioHeader, SocioTabBar } from "@/components/socio/SocioNav";

export const metadata = { title: { default: "Panel del socio", template: "%s · Panel del socio · GoPoint" } };

export default function SocioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-white">
      <SocioHeader />
      <main className="mx-auto max-w-[1280px] px-6 py-8 md:px-10 md:py-12">{children}</main>
      <SocioTabBar />
    </div>
  );
}
