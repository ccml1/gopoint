import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { FavoritesProvider } from "@/components/favorites";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "GoPoint · Reserva canchas en Lima", template: "%s · GoPoint" },
  description: "Encuentra, compara y reserva canchas deportivas en Lima por hora. Paga con tarjeta, Yape o Plin.",
  icons: { icon: "/figma/home/c1a71.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-PE" className={figtree.variable}>
      <body className="min-h-dvh bg-white font-sans text-ink">
        <FavoritesProvider>{children}</FavoritesProvider>
      </body>
    </html>
  );
}
