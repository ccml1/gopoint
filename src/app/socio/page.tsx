import { ArrowRight, CalendarDays, Coins, Plus, XCircle } from "lucide-react";
import Link from "next/link";
import { PageTitle, StatusBadge, panel } from "@/components/socio/ui";
import { buttonClass } from "@/components/ui/Button";

const stats = [
  { Icon: CalendarDays, label: "Reservas de hoy", value: "7" },
  { Icon: Coins, label: "Ingresos de hoy", value: "S/ 665" },
  { Icon: CalendarDays, label: "Reservas del mes", value: "20" },
  { Icon: XCircle, label: "Cancelaciones del mes", value: "1" },
];

const today = [
  { name: "Anthony Rodríguez", court: "Cancha 1", time: "08:30", status: "Confirmado" },
  { name: "Fernando Paredes", court: "Cancha 1", time: "13:00", status: "Pendiente" },
  { name: "Matías Olivera", court: "Cancha 1", time: "17:30", status: "Confirmado" },
  { name: "Felipe Cáceres", court: "Cancha 2", time: "19:00", status: "Confirmado" },
];

const months = [
  { m: "Abr", v: 2400 },
  { m: "May", v: 4100 },
  { m: "Jun", v: 3600 },
  { m: "Jul", v: 3200 },
];

export default function SocioHoy() {
  const max = 4500;
  return (
    <>
      <PageTitle
        title="¡Hola, Anthony!"
        subtitle="Hoy tienes 7 reservas en tus canchas."
        action={
          <Link href="/socio/reservas" className={buttonClass("dark", "md")}>
            <Plus className="size-4" strokeWidth={2.6} />
            Nueva reserva
          </Link>
        }
      />

      <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ Icon, label, value }) => (
          <div key={label} className={`${panel} p-5`}>
            <dt className="flex items-center gap-2 text-sm text-ink-2">
              <Icon className="size-4" strokeWidth={1.75} />
              {label}
            </dt>
            <dd className="mt-3 text-[32px] font-bold leading-none tracking-[-0.02em] tabular">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] [&>*]:min-w-0">
        <section>
          <div className="flex items-center justify-between">
            <h2 className="text-[22px] font-semibold">Reservas de hoy</h2>
            <Link href="/socio/reservas" className="flex items-center gap-1 text-sm font-semibold underline">
              Ver calendario <ArrowRight className="size-4" />
            </Link>
          </div>
          <ul className={`${panel} mt-4 divide-y divide-line-soft`}>
            {today.map((r) => (
              <li key={r.name + r.time} className="flex items-center gap-4 px-5 py-4">
                <span className="w-14 text-lg font-semibold tabular">{r.time}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{r.name}</span>
                  <span className="block text-sm text-ink-2">{r.court} · 1 hora</span>
                </span>
                <StatusBadge status={r.status} />
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-[22px] font-semibold">Ingresos por mes</h2>
          <div className={`${panel} mt-4 p-6`}>
            <p className="text-sm text-ink-2">Total del periodo</p>
            <p className="text-[28px] font-bold tabular">S/ 13,300</p>
            <div className="mt-6 flex h-48 items-end justify-between gap-4 border-b border-line" role="img" aria-label="Ingresos: abril S/ 2,400; mayo S/ 4,100; junio S/ 3,600; julio S/ 3,200">
              {months.map((b, i) => (
                <div key={b.m} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-xs font-semibold tabular text-ink-2">S/ {(b.v / 1000).toFixed(1)}k</span>
                  <span
                    className={`w-full max-w-12 rounded-t-lg ${i === 1 ? "bg-brand" : "bg-brand-100"}`}
                    style={{ height: `${(b.v / max) * 150}px` }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between gap-4 text-center text-xs font-semibold text-ink-2">
              {months.map((b) => (
                <span key={b.m} className="flex-1">{b.m}</span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
