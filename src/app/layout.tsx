import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

// Inter: tipografía del "Simple Design System" que usa el formulario de inicio de sesión en Figma.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GoPoint · Reserva de canchas",
  description: "Reserva tu cancha favorita de una manera sencilla y rápida con GoPoint.",
  icons: { icon: "/figma/home/c1a71.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#167403",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="min-h-dvh bg-white font-sans text-black">{children}</body>
    </html>
  );
}
