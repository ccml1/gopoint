import { Bell, Clock3, MapPin, Shield, Star } from "lucide-react";
import { ActionButton, CtaCard, ExploreToolbar, LevelBadge } from "@/components/community";
import { PageShell } from "@/components/site/PageShell";

export const metadata = { title: "Explorar equipos" };

const teams = [
  { name: "Club Libertad", area: "Surco", level: "Avanzado", when: "Hoy, 7:00 p. m. – 10:00 p. m.", sport: "Fútbol 7", Icon: Shield },
  { name: "Real Callao", area: "Miraflores", level: "Intermedio", when: "Hoy, 11:00 a. m. – 8:00 p. m.", sport: "Fútbol 11", Icon: Star },
  { name: "FC Usil", area: "La Molina", level: "Intermedio", when: "Hoy, 10:00 a. m. – 3:00 p. m.", sport: "Vóley", Icon: Bell },
];

export default function EquiposPage() {
  return (
    <PageShell>
      <main className="mx-auto grid max-w-[1280px] gap-10 [&>*]:min-w-0 px-6 py-10 md:px-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 lg:py-14">
        <section>
          <h1 className="text-[32px] font-bold tracking-[-0.025em]">Equipos que buscan rival</h1>
          <p className="mt-1 text-ink-2">Reta a un equipo de tu nivel y reserven la cancha juntos.</p>
          <ExploreToolbar
            placeholder="Busca por nombre de equipo"
            filters={[
              { label: "Deporte", options: ["Fútbol 7", "Fútbol 11", "Vóley"] },
              { label: "Nivel", options: ["Principiante", "Intermedio", "Avanzado"] },
              { label: "Horario", options: ["Mañana", "Tarde", "Noche"] },
              { label: "Zona", options: ["Surco", "Miraflores", "La Molina"] },
            ]}
          />
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {teams.map(({ name, area, level, when, sport, Icon }) => (
              <li key={name} className="flex flex-col rounded-2xl border border-line p-5 transition-shadow hover:shadow-card">
                <div className="flex items-center gap-4">
                  <span className="grid size-14 place-items-center rounded-2xl bg-surface-3">
                    <Icon className="size-7" strokeWidth={1.6} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-lg font-semibold">{name}</p>
                    <p className="text-sm text-ink-2">{sport}</p>
                  </div>
                  <LevelBadge level={level} />
                </div>
                <ul className="mt-4 space-y-1.5 text-sm text-ink-2">
                  <li className="flex items-center gap-2"><Clock3 className="size-4" />{when}</li>
                  <li className="flex items-center gap-2"><MapPin className="size-4" />{area}</li>
                </ul>
                <div className="mt-5 flex justify-end">
                  <ActionButton label="Retar" done="Reto enviado" />
                </div>
              </li>
            ))}
          </ul>
        </section>
        <aside>
          <CtaCard title="¿Quieres jugar un versus?" text="Crea tu equipo, invita a tus amigos y recibe retos de otros equipos." href="/equipos/crear" cta="Crear equipo" />
        </aside>
      </main>
    </PageShell>
  );
}
