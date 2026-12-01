"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

const input =
  "mt-[8px] h-[40px] w-full rounded-[8px] border border-[#d9d9d9] bg-white px-[16px] text-[16px] text-[#1e1e1e] outline-none transition-[border-color,box-shadow] placeholder:text-[#b3b3b3] focus:border-brand focus:shadow-[0_0_0_3px_rgba(22,116,3,0.18)]";

/** "Form Log In" del Simple Design System (Inter, 16px). */
export function LoginForm() {
  const router = useRouter();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push("/?menu=jugador");
      }}
      className="mt-[58px] rounded-[8px] bg-white p-[24px] font-[family-name:var(--font-inter)] lg:ml-[40px] lg:w-[500px]"
    >
      <label htmlFor="email" className="block text-[16px] leading-[22px] text-[#1e1e1e]">
        Email
      </label>
      <input id="email" type="email" autoComplete="email" required placeholder="Ingresa tu email" className={input} />

      <label htmlFor="password" className="mt-[24px] block text-[16px] leading-[22px] text-[#1e1e1e]">
        Contraseña
      </label>
      <input id="password" type="password" autoComplete="current-password" required placeholder="Ingresa tu contraseña" className={input} />

      <button
        type="submit"
        className="mt-[24px] h-[40px] w-full rounded-[8px] border border-[#0d4d00] bg-brand text-[16px] text-white transition-[filter,transform] hover:brightness-110 active:scale-[0.99]"
      >
        Iniciar sesión
      </button>
      <Link href="/login" className="mt-[24px] inline-block text-[16px] leading-[22px] text-[#1e1e1e] underline underline-offset-2 hover:text-brand">
        ¿Olvidaste tu contraseña?
      </Link>
    </form>
  );
}
