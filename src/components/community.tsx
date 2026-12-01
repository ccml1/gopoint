"use client";

import { ChevronDown, Search, Star } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/site/Header";

/* ---------- Explorar (jugadores, equipos, torneos) ---------- */

export function LevelBadge({ level }: { level: string }) {
  const tone = level === "Avanzado" ? "bg-ink text-white" : level === "Intermedio" ? "bg-brand-50 text-brand-700" : "bg-surface-3 text-ink";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${tone}`}>
      <Star className="size-3 fill-current" strokeWidth={0} />
      {level}
    </span>
  );
}

export function ExploreToolbar({ placeholder, filters }: { placeholder: string; filters: { label: string; options: string[] }[] }) {
  const [values, setValues] = useState<Record<string, string>>({});
  return (
    <div className="mt-6 space-y-4">
      <label className="flex h-14 items-center gap-3 rounded-full border border-line px-5 shadow-pill focus-within:border-ink">
        <Search className="size-4 shrink-0" strokeWidth={2.4} />
        <input type="search" placeholder={placeholder} className="w-full bg-transparent outline-none placeholder:text-ink-2" />
      </label>
      <div className="no-scrollbar flex gap-2 overflow-x-auto">
        {filters.map((f) => {
          const value = values[f.label];
          return (
            <label
              key={f.label}
              className={`relative flex h-10 shrink-0 items-center rounded-full border text-sm font-semibold transition-colors ${
                value ? "border-ink bg-surface-2" : "border-line hover:border-ink"
              }`}
            >
              <span className="sr-only">{f.label}</span>
              <select
                value={value ?? ""}
                onChange={(e) => setValues((v) => ({ ...v, [f.label]: e.target.value }))}
                className="h-full cursor-pointer appearance-none rounded-full bg-transparent pl-4 pr-9 outline-none"
              >
                <option value="">{f.label}</option>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 size-4" strokeWidth={2.2} />
            </label>
          );
        })}
      </div>
    </div>
  );
}

export function ActionButton({ label, done }: { label: string; done: string }) {
  const [sent, setSent] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setSent((v) => !v)}
      aria-pressed={sent}
      className={`press h-10 shrink-0 rounded-lg px-4 text-sm font-semibold transition-colors ${
        sent ? "border border-line bg-surface-2 text-ink" : "bg-brand-gradient text-white hover:brightness-110"
      }`}
    >
      {sent ? done : label}
    </button>
  );
}

export function CtaCard({ title, text, href, cta }: { title: string; text: string; href: string; cta: string }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-card lg:sticky lg:top-28">
      <h2 className="text-[22px] font-semibold leading-snug">{title}</h2>
      <p className="mt-2 text-ink-2">{text}</p>
      <Link href={href} className="press mt-6 grid h-12 place-items-center rounded-lg bg-ink font-semibold text-white hover:bg-black">
        {cta}
      </Link>
    </div>
  );
}

/* ---------- Formularios por pasos ---------- */

const field =
  "h-14 w-full rounded-xl border border-ink-3 bg-white px-4 text-base outline-none transition-[border-color,box-shadow] focus:border-ink focus:ring-1 focus:ring-ink";

export function Field({ id, label, hint, children }: { id: string; label: string; hint?: string; children?: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-sm text-ink-2">{hint}</p>}
    </div>
  );
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={field} />;
}

export function Select({ id, value, options }: { id: string; value: string; options: string[] }) {
  const all = options.includes(value) ? options : [value, ...options];
  return (
    <div className="relative">
      <select id={id} defaultValue={value} className={`${field} appearance-none pr-10`}>
        {all.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2" strokeWidth={2} />
    </div>
  );
}

export function Chips({ name, options, initial }: { name: string; options: string[]; initial: string }) {
  const [v, setV] = useState(initial);
  return (
    <div role="radiogroup" aria-label={name} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={v === o}
          onClick={() => setV(o)}
          className={`press h-11 rounded-full border px-5 text-sm font-semibold transition-colors ${v === o ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

/** Pantalla de formulario con barra de progreso y pie fijo (patrón de alta guiada). */
export function StepPage({
  title,
  subtitle,
  step = 1,
  steps = 1,
  backHref,
  backLabel = "Atrás",
  nextHref,
  nextLabel,
  children,
}: {
  title: string;
  subtitle?: string;
  step?: number;
  steps?: number;
  backHref: string;
  backLabel?: string;
  nextHref: string;
  nextLabel: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex h-20 items-center justify-between px-6 md:px-12">
        <Logo />
        <Link href={backHref} className="press rounded-full border border-line px-4 py-2 text-sm font-semibold hover:border-ink">
          Guardar y salir
        </Link>
      </header>
      <form
        className="flex flex-1 flex-col"
        onSubmit={(e) => {
          e.preventDefault();
          router.push(nextHref);
        }}
      >
        <main className="mx-auto w-full max-w-[640px] flex-1 px-6 pb-16 pt-6 md:pt-12">
          {steps > 1 && <p className="text-sm font-semibold text-ink-2">Paso {step} de {steps}</p>}
          <h1 className="mt-1 text-[32px] font-bold leading-tight tracking-[-0.025em]">{title}</h1>
          {subtitle && <p className="mt-2 text-lg text-ink-2">{subtitle}</p>}
          <div className="mt-10 space-y-8">{children}</div>
        </main>
        <footer className="sticky bottom-0 bg-white">
          <div className="h-1.5 bg-surface-3">
            <div className="h-full bg-ink transition-[width] duration-500 ease-[var(--ease-out-expo)]" style={{ width: `${(step / steps) * 100}%` }} />
          </div>
          <div className="flex items-center justify-between px-6 py-4 md:px-12">
            <Link href={backHref} className="rounded-lg px-2 py-2 font-semibold underline hover:bg-surface-3">
              {backLabel}
            </Link>
            <button type="submit" className="press h-12 rounded-lg bg-ink px-8 font-semibold text-white hover:bg-black">
              {nextLabel}
            </button>
          </div>
        </footer>
      </form>
    </div>
  );
}
