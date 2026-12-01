import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Explore } from "@/components/site/Explore";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import { type Auth, Header } from "@/components/site/Header";
import { MobileTabBar } from "@/components/site/MobileTabBar";
import type { Field } from "@/components/site/SearchBar";
import { PHOTOS, courts } from "@/lib/data";

export type HomeParams = { menu?: string; distrito?: string; dia?: string; hora?: string };

function resolveAuth(menu?: string): { auth: Auth; open: boolean } {
  if (menu === "invitado") return { auth: "guest", open: true };
  if (menu === "jugador") return { auth: "player", open: false };
  if (menu === "abierto") return { auth: "player", open: true };
  return { auth: "guest", open: false };
}

export function HomeView({ params, initialField = null }: { params: HomeParams; initialField?: Field | null }) {
  const { auth, open } = resolveAuth(params.menu);
  const initial = { where: params.distrito, day: params.dia, hour: params.hora };
  const where = params.distrito?.trim();
  const list = where ? courts.filter((c) => c.district.toLowerCase().includes(where.toLowerCase())) : courts;
  const shown = list.length ? list : courts;
  const heading = where
    ? list.length
      ? `${list.length} ${list.length === 1 ? "cancha" : "canchas"} en ${where}`
      : `Aún no hay canchas en ${where}. Te mostramos todas las de Lima.`
    : undefined;

  return (
    <>
      <Header mode="home" auth={auth} menuOpen={open} initial={initial} initialField={initialField} key={`${params.menu ?? ""}${initialField ?? ""}`} />
      <main>
        <Explore courts={shown} heading={heading} />

        {/* Invitación a socios */}
        <section className="mx-auto max-w-[1760px] px-6 pb-16 lg:px-10 xl:px-20">
          <div className="relative overflow-hidden rounded-3xl bg-ink">
            <Image src={PHOTOS.hinchas} alt="" fill sizes="100vw" className="object-cover opacity-45" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" aria-hidden />
            <div className="relative max-w-xl px-8 py-14 text-white md:px-14 md:py-20">
              <p className="text-sm font-semibold text-brand-100">Para dueños de canchas</p>
              <h2 className="mt-3 text-[32px] font-bold leading-[1.1] tracking-[-0.025em] md:text-[44px]">
                Llena tus horarios libres con GoPoint
              </h2>
              <p className="mt-4 text-lg text-white/85">
                Publica tu cancha, recibe reservas pagadas en línea y gestiona tus horarios, cobros y torneos desde un solo panel.
              </p>
              <Link
                href="/registro?rol=socio"
                className="press mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-white px-6 font-semibold text-ink transition-colors hover:bg-surface-2"
              >
                Pon tu cancha en GoPoint
                <ArrowRight className="size-4" strokeWidth={2.4} />
              </Link>
            </div>
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section id="preguntas" className="scroll-mt-24 mx-auto grid max-w-[1760px] gap-10 px-6 pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:px-10 xl:px-20">
          <div>
            <h2 className="text-[32px] font-bold leading-tight tracking-[-0.025em]">Respondemos tus preguntas</h2>
            <p className="mt-3 max-w-sm text-ink-2">
              ¿Tienes otra duda? Escríbenos desde el{" "}
              <Link href="/socio/soporte" className="font-semibold text-ink underline">
                Centro de ayuda
              </Link>
              .
            </p>
          </div>
          <Faq />
        </section>
      </main>
      <Footer />
      <MobileTabBar />
    </>
  );
}
