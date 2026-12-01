import { CalendarDays, MapPin, Plus, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ActionButton, ExploreToolbar, LevelBadge } from "@/components/community";
import { PageShell } from "@/components/site/PageShell";
import { buttonClass } from "@/components/ui/Button";
import { PHOTOS } from "@/lib/data";

export const metadata = { title: "Torneos" };

const torneos = [
  { name: "Copa La Molina", address: "Abraham Valdelomar 111, Santa Anita", level: "Avanzado", when: "Hoy, 4:00 p. m. – 10:00 p. m.", prize: "S/ 2,000", img: PHOTOS.hinchas },
  { name: "Liga Nocturna", address: "Abraham Valdelomar 111, Santa Anita", level: "Intermedio", when: "Hoy, 2:00 p. m. – 8:00 p. m.", prize: "S/ 1,000", img: PHOTOS.noche },
  { name: "Torneo Relámpago", address: "Jirón Cusco 1314, Callao", level: "Intermedio", when: "Hoy, 5:00 p. m. – 10:00 p. m.", prize: "S/ 800", img: PHOTOS.atardecer },
];

const ranking = [
  { team: "Equipo Rayo", pts: 45 },
  { team: "Equipo Titanes", pts: 41 },
  { team: "Equipo Vanguardia", pts: 40 },
  { team: "Los Invencibles", pts: 35 },
  { team: "Equipo Fénix", pts: 34 },
  { team: "Equipo Centinelas", pts: 32 },
  { team: "Los Dragones", pts: 28 },
];
const medal = ["bg-[#e8c547] text-ink", "bg-[#c9c9c9] text-ink", "bg-[#d9904a] text-white"];

export default function TorneosPage() {
  return (
    <PageShell>
      <main className="mx-auto grid max-w-[1280px] gap-10 [&>*]:min-w-0 px-6 py-10 md:px-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 lg:py-14">
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-[32px] font-bold tracking-[-0.025em]">Torneos</h1>
              <p className="mt-1 text-ink-2">Inscribe a tu equipo y compite por premios.</p>
            </div>
            <Link href="/torneos/crear" className={buttonClass("dark", "md")}>
              <Plus className="size-4" strokeWidth={2.6} /> Crear torneo
            </Link>
          </div>
          <ExploreToolbar
            placeholder="Busca un torneo por nombre"
            filters={[
              { label: "Nivel", options: ["Principiante", "Intermedio", "Avanzado"] },
              { label: "Fecha", options: ["Hoy", "Esta semana", "Este mes"] },
              { label: "Premio", options: ["Más de S/ 1,000", "Hasta S/ 1,000"] },
            ]}
          />
          <ul className="mt-8 space-y-4">
            {torneos.map((t) => (
              <li key={t.name} className="flex flex-col gap-4 rounded-2xl border border-line p-4 transition-shadow hover:shadow-card sm:flex-row sm:items-center">
                <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-xl sm:aspect-square sm:w-28">
                  <Image src={t.img} alt="" fill sizes="112px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold">{t.name}</h2>
                    <LevelBadge level={t.level} />
                  </div>
                  <ul className="mt-2 space-y-1 text-sm text-ink-2">
                    <li className="flex items-center gap-2"><MapPin className="size-4" />{t.address}</li>
                    <li className="flex items-center gap-2"><CalendarDays className="size-4" />{t.when}</li>
                  </ul>
                </div>
                <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">
                  <p className="text-right">
                    <span className="block text-xs text-ink-2">Premio</span>
                    <span className="flex items-center gap-1.5 text-lg font-bold tabular"><Trophy className="size-4 text-brand" />{t.prize}</span>
                  </p>
                  <ActionButton label="Inscribirme" done="Inscrito" />
                </div>
              </li>
            ))}
          </ul>
        </section>
        <aside>
          <div className="rounded-3xl bg-white p-6 shadow-card lg:sticky lg:top-28">
            <h2 className="text-[22px] font-semibold">Ranking de equipos</h2>
            <ol className="mt-4 divide-y divide-line-soft">
              {ranking.map((r, i) => (
                <li key={r.team} className="flex items-center gap-4 py-3">
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold tabular ${medal[i] ?? "bg-surface-3"}`}>{i + 1}</span>
                  <span className="flex-1 font-medium">{r.team}</span>
                  <span className="text-sm font-semibold tabular">{r.pts} pts</span>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </main>
    </PageShell>
  );
}
