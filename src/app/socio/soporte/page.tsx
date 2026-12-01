import { Mail, MessageCircle, Phone } from "lucide-react";
import { Faq } from "@/components/site/Faq";
import { PageTitle, panel } from "@/components/socio/ui";

export const metadata = { title: "Soporte" };

const faqs = [
  { q: "¿Cómo gestiono las reservas de mi cancha?", a: "En Reservas ves el calendario del día por cancha; desde ahí creas reservas nuevas o revisas el detalle de cada turno." },
  { q: "¿Cómo cambio los horarios de disponibilidad?", a: "En Mis canchas, entra a Editar y ajusta los horarios disponibles de cada cancha." },
  { q: "¿Dónde veo reportes de mis reservas?", a: "La pestaña Hoy muestra reservas, ingresos y cancelaciones del mes, con la evolución mensual de ingresos." },
  { q: "¿Puedo pausar una cancha?", a: "Sí. En Mis canchas usa Pausar y la cancha dejará de recibir reservas hasta que la actives otra vez." },
  { q: "¿Dónde encuentro ayuda adicional?", a: "Escríbenos por correo o WhatsApp y te respondemos en el día." },
];

const contact = [
  { Icon: Phone, t: "Llámanos", d: "+51 987 654 321", href: "tel:+51987654321" },
  { Icon: Mail, t: "Escríbenos", d: "soporte@gopoint.pe", href: "mailto:soporte@gopoint.pe" },
  { Icon: MessageCircle, t: "WhatsApp", d: "Respuesta en minutos", href: "https://wa.me/51987654321" },
];

export default function Soporte() {
  return (
    <>
      <PageTitle title="Soporte" subtitle="¿Tienes problemas con la plataforma? Contáctanos por el canal que prefieras." />
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {contact.map(({ Icon, t, d, href }) => (
          <a key={t} href={href} className={`${panel} press p-5 transition-shadow hover:shadow-card`}>
            <Icon className="size-7" strokeWidth={1.6} />
            <p className="mt-6 font-semibold">{t}</p>
            <p className="text-sm text-ink-2">{d}</p>
          </a>
        ))}
      </div>
      <h2 className="mt-14 text-[22px] font-semibold">Preguntas frecuentes</h2>
      <div className="mt-4 max-w-3xl">
        <Faq items={faqs} />
      </div>
    </>
  );
}
