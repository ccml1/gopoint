import { Clock3, MapPin } from "lucide-react";
import { ActionButton, CtaCard, ExploreToolbar, LevelBadge } from "@/components/community";
import { PageShell } from "@/components/site/PageShell";
import { user } from "@/lib/data";

export const metadata = { title: "Explorar jugadores" };

const players = [
  { name: "Juan Pérez", pos: "Delantero", level: "Avanzado", when: "Hoy, 7:00 p. m. – 10:00 p. m.", zone: "La Molina" },
  { name: "Esteban Torres", pos: "Arquero", level: "Intermedio", when: "Hoy, 11:00 a. m. – 8:00 p. m.", zone: "Callao" },
  { name: "Diego Ramos", pos: "Defensa", level: "Intermedio", when: "Hoy, 10:00 a. m. – 3:00 p. m.", zone: "Santa Anita" },
  { name: "Lucía Fernández", pos: "Mediocampista", level: "Principiante", when: "Mañana, 6:00 p. m. – 9:00 p. m.", zone: "Surco" },
];

export default function JugadoresPage() {
  return (
    <PageShell>
      <main className="mx-auto grid max-w-[1280px] gap-10 [&>*]:min-w-0 px-6 py-10 md:px-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 lg:py-14">
        <section>
          <h1 className="text-[32px] font-bold tracking-[-0.025em]">Jugadores disponibles</h1>
          <p className="mt-1 text-ink-2">Completa tu partido con gente que quiere jugar hoy.</p>
          <ExploreToolbar
            placeholder="Busca por nombre, posición o nivel"
            filters={[
              { label: "Deporte", options: ["Fútbol", "Vóley", "Básquet"] },
              { label: "Nivel", options: ["Principiante", "Intermedio", "Avanzado"] },
              { label: "Horario", options: ["Mañana", "Tarde", "Noche"] },
              { label: "Zona", options: ["La Molina", "Callao", "Santa Anita", "Surco"] },
            ]}
          />
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {players.map((p) => (
              <li key={p.name} className="flex flex-col rounded-2xl border border-line p-5 transition-shadow hover:shadow-card">
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={user.avatar} alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-lg font-semibold">{p.name}</p>
                    <p className="text-sm text-ink-2">{p.pos}</p>
                  </div>
                  <LevelBadge level={p.level} />
                </div>
                <ul className="mt-4 space-y-1.5 text-sm text-ink-2">
                  <li className="flex items-center gap-2"><Clock3 className="size-4" />{p.when}</li>
                  <li className="flex items-center gap-2"><MapPin className="size-4" />{p.zone}</li>
                </ul>
                <div className="mt-5 flex justify-end">
                  <ActionButton label="Invitar al partido" done="Invitación enviada" />
                </div>
              </li>
            ))}
          </ul>
        </section>
        <aside>
          <CtaCard title="¿Estás disponible para jugar?" text="Publica tu disponibilidad y deja que los equipos te encuentren." href="/disponibilidad" cta="Publicar mi disponibilidad" />
        </aside>
      </main>
    </PageShell>
  );
}
