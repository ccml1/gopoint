import Link from "next/link";
import { AuthLayout, SocialButtons } from "@/components/AuthLayout";
import { LoginForm } from "./LoginForm";

export const metadata = { title: "Iniciar sesión · GoPoint" };

export default function LoginPage() {
  return (
    <AuthLayout>
      <div className="mx-auto max-w-[580px] px-5 pb-16 pt-16 lg:mx-0 lg:px-0 lg:pt-[187px]">
        <h1 className="text-[40px] font-bold leading-[59px] text-brand sm:text-[48px] lg:ml-[41px]">Bienvenido</h1>
        <LoginForm />
        <SocialButtons label="Iniciar sesión con" lines={false} className="mt-[66px] lg:ml-[64px] lg:w-[491px]" />
        <p className="mt-[37px] text-center text-[12px] font-bold lg:ml-[88px] lg:w-[428px]">
          <span className="text-white/50">¿Eres nuevo?</span>{" "}
          <Link href="/registro" className="text-white underline-offset-2 hover:underline">
            Crea una cuenta
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
