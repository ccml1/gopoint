import { Footer } from "@/components/site/Footer";
import { type Auth, Header } from "@/components/site/Header";
import { MobileTabBar } from "@/components/site/MobileTabBar";

/** Estructura común de las páginas internas (encabezado compacto + pie + barra del celular). */
export function PageShell({
  children,
  auth = "player",
  menuOpen = false,
  menuKey,
}: {
  children: React.ReactNode;
  auth?: Auth;
  menuOpen?: boolean;
  menuKey?: string;
}) {
  return (
    <>
      <Header mode="compact" auth={auth} menuOpen={menuOpen} key={menuKey} />
      {children}
      <Footer />
      <MobileTabBar />
    </>
  );
}
