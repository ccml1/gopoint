import { AuthLayout, SocialButtons } from "@/components/AuthLayout";
import { RegisterForm } from "./RegisterForm";

export const metadata = { title: "Registro · GoPoint" };

export default async function RegistroPage({ searchParams }: { searchParams: Promise<{ rol?: string }> }) {
  const { rol } = await searchParams;
  return (
    <AuthLayout>
      <RegisterForm initialRol={rol === "socio" ? "socio" : "jugador"} />
      <SocialButtons label="Continuar con" className="mx-auto max-w-[580px] px-5 pb-16 lg:mx-0 lg:mt-[53px] lg:pl-[45px] lg:pr-[104px]" />
    </AuthLayout>
  );
}
