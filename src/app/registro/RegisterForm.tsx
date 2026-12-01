"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Rol = "jugador" | "socio";

const fields = [
  { id: "nombres", placeholder: "Ingresa tus nombres completos", type: "text", autoComplete: "name" },
  { id: "numero", placeholder: "Ingresa tu número", type: "tel", autoComplete: "tel" },
  { id: "correo", placeholder: "Ingresa tu correo electronico", type: "email", autoComplete: "email" },
  { id: "clave", placeholder: "Ingresa tu contraseña", type: "password", autoComplete: "new-password" },
  { id: "clave2", placeholder: "Confirma contraseña", type: "password", autoComplete: "new-password" },
];

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12.5l4.2 4.2L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function RegisterForm({ initialRol }: { initialRol: Rol }) {
  const router = useRouter();
  const [rol, setRol] = useState<Rol>(initialRol);

  const select = (r: Rol) => {
    setRol(r);
    router.replace(r === "socio" ? "/registro?rol=socio" : "/registro", { scroll: false });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push(rol === "socio" ? "/socio" : "/perfil");
      }}
      className="mx-auto w-full max-w-[580px] px-5 pb-12 pt-[20px] lg:mx-0 lg:px-[40px] lg:pb-0"
    >
      <h1 className="text-[40px] font-bold leading-[59px] text-brand sm:text-[48px] lg:ml-[1px]">Registro</h1>

      <div
        role="radiogroup"
        aria-label="Tipo de cuenta"
        className="mx-auto mt-[32px] grid h-[40px] w-full max-w-[434px] grid-cols-2 overflow-hidden rounded-full border border-[#79747e] text-[14px] font-medium tracking-[0.1px] lg:ml-[32px]"
      >
        {(["jugador", "socio"] as const).map((r, i) => {
          const active = rol === r;
          return (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => select(r)}
              className={`flex items-center justify-center gap-[8px] uppercase transition-colors duration-200 ${
                i === 1 ? "border-l border-[#79747e]" : ""
              } ${active ? "bg-brand text-white" : "bg-[#9d9d9d] text-[#1d1b20] hover:bg-[#a9a9a9]"}`}
            >
              {active && <Check />}
              {r}
            </button>
          );
        })}
      </div>

      <div className="mt-[52px] space-y-[16px]">
        {fields.map((f) => (
          <div key={f.id}>
            <label htmlFor={f.id} className="sr-only">
              {f.placeholder}
            </label>
            <input
              id={f.id}
              name={f.id}
              type={f.type}
              autoComplete={f.autoComplete}
              placeholder={f.placeholder}
              required
              className="h-[60px] w-full rounded-[4px] border border-black bg-white px-[16px] text-[16px] text-black outline-none transition-shadow placeholder:text-black focus:shadow-[0_0_0_3px_rgba(22,116,3,0.35)]"
            />
          </div>
        ))}
      </div>

      <button
        type="submit"
        className="mt-[30px] h-[60px] w-full rounded-[6px] bg-brand text-[16px] font-bold text-white shadow-[0_4px_4px_rgba(0,0,0,0.1)] transition-[filter,transform] hover:brightness-110 active:scale-[0.99]"
      >
        Registrarse
      </button>
      {/* El divisor y los botones sociales se renderizan en la página */}
    </form>
  );
}
