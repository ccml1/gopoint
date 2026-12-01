import { AuthShell, RegisterForm } from "@/components/site/Auth";

export const metadata = { title: "Crear cuenta" };

export default async function RegistroPage({ searchParams }: { searchParams: Promise<{ rol?: string }> }) {
  const { rol } = await searchParams;
  const socio = rol === "socio";
  return (
    <AuthShell quote={socio ? "Llena tus horarios libres con jugadores de todo Lima." : "Reserva la cancha, nosotros nos encargamos del resto."}>
      <RegisterForm initialRol={socio ? "socio" : "jugador"} key={socio ? "s" : "j"} />
    </AuthShell>
  );
}
