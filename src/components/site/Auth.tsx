"use client";

import { Building2, Eye, EyeOff, Mail, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/site/Header";
import { PHOTOS } from "@/lib/data";

export function AuthShell({ children, quote }: { children: React.ReactNode; quote: string }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="relative hidden overflow-hidden bg-ink lg:block">
        <Image src={PHOTOS.hinchas} alt="" fill priority sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" aria-hidden />
        <p className="absolute bottom-12 left-12 right-12 max-w-lg text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-white">{quote}</p>
      </div>
      <div className="flex flex-col px-6 py-6 sm:px-12">
        <Logo />
        <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center py-10">{children}</div>
      </div>
    </div>
  );
}

const group = "overflow-hidden rounded-xl border border-ink-3 focus-within:border-ink focus-within:ring-1 focus-within:ring-ink";
const cell = "relative block px-3 pb-2 pt-6";
const floatLabel = "pointer-events-none absolute left-3 top-2 text-xs text-ink-2";
const input = "w-full bg-transparent text-base outline-none placeholder:text-ink-3";

function Social() {
  return (
    <>
      <div className="my-6 flex items-center gap-4 text-xs text-ink-2">
        <span className="h-px flex-1 bg-line" /> o <span className="h-px flex-1 bg-line" />
      </div>
      <div className="space-y-3">
        {[
          { n: "Google", src: "/figma/auth/5703d.svg" },
          { n: "Facebook", src: "/figma/auth/9c553.svg" },
        ].map((s) => (
          <button
            key={s.n}
            type="button"
            className="press relative flex h-12 w-full items-center justify-center rounded-lg border border-ink text-sm font-semibold transition-colors hover:bg-surface-2"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt="" width={20} height={20} className="absolute left-5 invert" />
            Continuar con {s.n}
          </button>
        ))}
        <button type="button" className="press relative flex h-12 w-full items-center justify-center rounded-lg border border-ink text-sm font-semibold transition-colors hover:bg-surface-2">
          <Mail className="absolute left-5 size-5" strokeWidth={1.75} />
          Continuar con correo
        </button>
      </div>
    </>
  );
}

function PasswordField({ label, autoComplete }: { label: string; autoComplete: string }) {
  const [show, setShow] = useState(false);
  return (
    <label className={cell}>
      <span className={floatLabel}>{label}</span>
      <span className="flex items-center gap-2">
        <input type={show ? "text" : "password"} required autoComplete={autoComplete} placeholder="••••••••" className={input} />
        <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"} className="text-ink-2 hover:text-ink">
          {show ? <EyeOff className="size-5" strokeWidth={1.75} /> : <Eye className="size-5" strokeWidth={1.75} />}
        </button>
      </span>
    </label>
  );
}

export function LoginForm() {
  const router = useRouter();
  return (
    <>
      <h1 className="text-[32px] font-bold tracking-[-0.025em]">Te damos la bienvenida</h1>
      <p className="mt-2 text-ink-2">Inicia sesión para reservar y ver tus partidos.</p>
      <form
        className="mt-8"
        onSubmit={(e) => {
          e.preventDefault();
          router.push("/?menu=jugador");
        }}
      >
        <div className={group}>
          <label className={cell}>
            <span className={floatLabel}>Correo electrónico</span>
            <input type="email" required autoComplete="email" placeholder="tu@correo.com" className={input} />
          </label>
          <div className="border-t border-ink-3">
            <PasswordField label="Contraseña" autoComplete="current-password" />
          </div>
        </div>
        <Link href="/login" className="mt-3 inline-block text-sm font-semibold underline">
          ¿Olvidaste tu contraseña?
        </Link>
        <button type="submit" className="press mt-6 h-12 w-full rounded-lg bg-brand-gradient font-semibold text-white transition-[filter] hover:brightness-110">
          Iniciar sesión
        </button>
      </form>
      <Social />
      <p className="mt-8 text-center text-sm text-ink-2">
        ¿Eres nuevo en GoPoint?{" "}
        <Link href="/registro" className="font-semibold text-ink underline">
          Crea una cuenta
        </Link>
      </p>
    </>
  );
}

type Rol = "jugador" | "socio";

export function RegisterForm({ initialRol }: { initialRol: Rol }) {
  const router = useRouter();
  const [rol, setRol] = useState<Rol>(initialRol);

  const roles = [
    { id: "jugador" as const, Icon: UserRound, title: "Quiero jugar", text: "Reserva canchas y únete a partidos" },
    { id: "socio" as const, Icon: Building2, title: "Tengo una cancha", text: "Publica y recibe reservas pagadas" },
  ];

  return (
    <>
      <h1 className="text-[32px] font-bold tracking-[-0.025em]">Crea tu cuenta</h1>
      <p className="mt-2 text-ink-2">Es gratis y toma menos de un minuto.</p>

      <div role="radiogroup" aria-label="Tipo de cuenta" className="mt-8 grid grid-cols-2 gap-3">
        {roles.map(({ id, Icon, title, text }) => {
          const active = rol === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => {
                setRol(id);
                router.replace(id === "socio" ? "/registro?rol=socio" : "/registro", { scroll: false });
              }}
              className={`press rounded-xl border p-4 text-left transition-[border-color,box-shadow,background-color] ${
                active ? "border-ink bg-surface-2 ring-1 ring-ink" : "border-line hover:border-ink"
              }`}
            >
              <Icon className={`size-7 ${active ? "text-brand" : ""}`} strokeWidth={1.6} />
              <span className="mt-3 block font-semibold">{title}</span>
              <span className="mt-0.5 block text-sm leading-snug text-ink-2">{text}</span>
            </button>
          );
        })}
      </div>

      <form
        className="mt-6"
        onSubmit={(e) => {
          e.preventDefault();
          router.push(rol === "socio" ? "/socio" : "/perfil");
        }}
      >
        <div className={group}>
          <label className={cell}>
            <span className={floatLabel}>{rol === "socio" ? "Nombre del negocio o responsable" : "Nombres completos"}</span>
            <input required autoComplete="name" placeholder={rol === "socio" ? "Ej. Deportop" : "Ej. Anthony Rodríguez"} className={input} />
          </label>
          <label className={`${cell} border-t border-ink-3`}>
            <span className={floatLabel}>Celular</span>
            <input type="tel" required autoComplete="tel" placeholder="987 654 321" className={`${input} tabular`} />
          </label>
          <label className={`${cell} border-t border-ink-3`}>
            <span className={floatLabel}>Correo electrónico</span>
            <input type="email" required autoComplete="email" placeholder="tu@correo.com" className={input} />
          </label>
          <div className="border-t border-ink-3">
            <PasswordField label="Contraseña (mínimo 8 caracteres)" autoComplete="new-password" />
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-ink-2">
          Al continuar aceptas los Términos de GoPoint y la Política de privacidad. Te enviaremos confirmaciones de reserva por correo.
        </p>
        <button type="submit" className="press mt-6 h-12 w-full rounded-lg bg-brand-gradient font-semibold text-white transition-[filter] hover:brightness-110">
          {rol === "socio" ? "Crear cuenta de socio" : "Crear cuenta"}
        </button>
      </form>
      <Social />
      <p className="mt-8 text-center text-sm text-ink-2">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-semibold text-ink underline">
          Inicia sesión
        </Link>
      </p>
    </>
  );
}
