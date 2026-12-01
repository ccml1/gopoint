import { BadgeCheck, CalendarCheck, MessageSquareText, Trophy } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { user } from "@/lib/data";
import { ProfileInfo } from "./ProfileInfo";

export const metadata = { title: "Mi perfil" };

const stats = [
  { n: "12", l: "Reservas" },
  { n: "4", l: "Reseñas" },
  { n: "1", l: "Año en GoPoint" },
];

// "Perfil - Jugador" y "Perfil - Jugador 2" (?menu=abierto muestra el menú de cuenta desplegado).
export default async function PerfilPage({ searchParams }: { searchParams: Promise<{ menu?: string }> }) {
  const { menu } = await searchParams;
  return (
    <PageShell menuOpen={menu === "abierto"} menuKey={menu ?? "base"}>
      <main className="mx-auto grid max-w-[1120px] gap-12 px-6 py-10 md:px-10 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-20 lg:py-14">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-center rounded-3xl bg-white p-6 shadow-card">
            <div className="flex flex-col items-center text-center">
              <span className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={user.avatar} alt="" width={104} height={104} className="size-[104px] rounded-full object-cover" />
                <span className="absolute bottom-1 right-1 grid size-8 place-items-center rounded-full bg-brand text-white ring-4 ring-white">
                  <BadgeCheck className="size-4" strokeWidth={2.4} />
                </span>
              </span>
              <h1 className="mt-3 text-[28px] font-bold leading-tight">{user.name}</h1>
              <p className="text-sm font-semibold text-ink-2">Jugador · {user.code}</p>
            </div>
            <dl className="divide-y divide-line pl-6">
              {stats.map((s) => (
                <div key={s.l} className="py-2.5">
                  <dt className="sr-only">{s.l}</dt>
                  <dd>
                    <span className="block text-[22px] font-bold leading-none tabular">{s.n}</span>
                    <span className="text-[10px] font-semibold">{s.l}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-8 rounded-3xl border border-line p-6">
            <h2 className="text-[22px] font-semibold">Información confirmada</h2>
            <ul className="mt-4 space-y-3">
              {["Correo electrónico", "Número de celular"].map((t, i) => (
                <li key={t} className={`flex items-center gap-3 ${i ? "text-ink-2" : ""}`}>
                  <BadgeCheck className={`size-5 ${i ? "text-ink-3" : "text-brand"}`} strokeWidth={1.75} />
                  {t}
                  {i ? <span className="ml-auto text-sm font-semibold text-ink underline">Confirmar</span> : null}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <section>
          <h2 className="text-[32px] font-bold tracking-[-0.025em]">Información personal</h2>
          <p className="mt-2 text-ink-2">Las canchas ven tu nombre y celular cuando reservas.</p>
          <div className="mt-6">
            <ProfileInfo />
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { Icon: CalendarCheck, t: "Mis reservas", d: "Próximos partidos y pagos", href: "/mis-reservas" },
              { Icon: Trophy, t: "Torneos", d: "Inscríbete con tu equipo", href: "/torneos" },
              { Icon: MessageSquareText, t: "Centro de ayuda", d: "Resuelve dudas rápido", href: "/#preguntas" },
            ].map(({ Icon, t, d, href }) => (
              <a key={t} href={href} className="press rounded-2xl border border-line p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-card">
                <Icon className="size-7" strokeWidth={1.6} />
                <p className="mt-6 font-semibold">{t}</p>
                <p className="text-sm text-ink-2">{d}</p>
              </a>
            ))}
          </div>
        </section>
      </main>
    </PageShell>
  );
}
