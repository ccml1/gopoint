import { CalendarDays, Clock3, MapPin, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";
import { buttonClass } from "@/components/ui/Button";
import { courts, formatSoles } from "@/lib/data";

export const metadata = { title: "Mis reservas" };

const upcoming = [
  { code: "GP-002", court: courts[0], date: "Sábado 15 de marzo", time: "20:00 – 21:00", turno: "Noche", total: 101, status: "Confirmada" },
  { code: "GP-007", court: courts[4], date: "Miércoles 19 de marzo", time: "19:00 – 20:30", turno: "Noche", total: 113.5, status: "Pago pendiente" },
];
const past = [
  { code: "GP-001", court: courts[1], date: "8 de marzo", time: "18:00", total: 101 },
  { code: "GP-000", court: courts[3], date: "1 de marzo", time: "10:00", total: 181 },
];

// "Mis Reservas" y "Mis Reservas 2" (?menu=abierto).
export default async function MisReservasPage({ searchParams }: { searchParams: Promise<{ menu?: string }> }) {
  const { menu } = await searchParams;
  return (
    <PageShell menuOpen={menu === "abierto"} menuKey={menu ?? "base"}>
      <main className="mx-auto max-w-[1120px] px-6 py-10 md:px-10 lg:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="text-[32px] font-bold tracking-[-0.025em]">Mis reservas</h1>
          <label className="flex h-12 w-full items-center gap-3 rounded-full border border-line px-5 shadow-pill focus-within:border-ink sm:w-80">
            <Search className="size-4 shrink-0" strokeWidth={2.4} />
            <input placeholder="Buscar por cancha o código" className="w-full bg-transparent text-sm outline-none placeholder:text-ink-2" />
          </label>
        </div>

        <h2 className="mt-10 text-[22px] font-semibold">Próximas</h2>
        <div className="mt-5 grid gap-6 lg:grid-cols-2">
          {upcoming.map((r) => (
            <article key={r.code} className="overflow-hidden rounded-2xl border border-line shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <div className="flex flex-col sm:flex-row">
                <div className="relative aspect-[16/9] sm:aspect-auto sm:w-48 sm:shrink-0">
                  <Image src={r.court.images[0]} alt="" fill sizes="(min-width: 640px) 192px, 100vw" className="object-cover" />
                </div>
                <div className="flex-1 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold leading-snug">{r.court.name}</h3>
                      <p className="text-sm text-ink-2">{r.court.sport} · Código {r.code}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        r.status === "Confirmada" ? "bg-brand-50 text-brand-700" : "bg-warning-50 text-warning"
                      }`}
                    >
                      {r.status}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-1.5 text-sm">
                    <li className="flex items-center gap-2"><CalendarDays className="size-4 text-ink-2" />{r.date}</li>
                    <li className="flex items-center gap-2"><Clock3 className="size-4 text-ink-2" />{r.time} · {r.turno}</li>
                    <li className="flex items-center gap-2"><MapPin className="size-4 text-ink-2" />{r.court.district}</li>
                  </ul>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3">
                <p className="text-sm">
                  Total <b className="tabular">{formatSoles(r.total)}</b>
                </p>
                <div className="flex gap-2">
                  <Link href={`/canchas/${r.court.slug}`} className={buttonClass("ghost", "sm", "underline")}>
                    Ver cancha
                  </Link>
                  <Link href="/pago/resumen" className={buttonClass(r.status === "Confirmada" ? "outline" : "dark", "sm")}>
                    {r.status === "Confirmada" ? "Ver detalles" : "Completar pago"}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <h2 className="mt-14 text-[22px] font-semibold">Pasadas</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {past.map((r) => (
            <li key={r.code}>
              <Link href={`/canchas/${r.court.slug}`} className="press group flex items-center gap-4 rounded-xl p-2 hover:bg-surface-2">
                <span className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                  <Image src={r.court.images[0]} alt="" fill sizes="64px" className="object-cover" />
                </span>
                <span className="min-w-0 text-sm">
                  <span className="block truncate font-semibold">{r.court.name}</span>
                  <span className="block text-ink-2">{r.date} · {r.time}</span>
                  <span className="block font-semibold underline">Reservar de nuevo</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </PageShell>
  );
}
