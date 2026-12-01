import { Faq } from "@/components/Faq";
import { IconMail, IconPhone, IconWhatsapp } from "@/components/socio/icons";

const faqs = [
  { q: "¿Cómo gestiono las reservas de mi cancha?", a: "Desde Reservas puedes ver la grilla del día por cancha, crear una nueva reserva o revisar el detalle de cada turno." },
  { q: "¿Cómo cambio los horarios de disponibilidad de mi cancha?", a: "En Mis canchas, entra a Editar y ajusta los horarios disponibles de cada cancha." },
  { q: "¿Cómo obtengo reportes o estadísticas de mis reservas?", a: "El Dashboard muestra tus reservas, ingresos y cancelaciones del mes, junto con la estadística mensual." },
  { q: "¿Puedo modificar mi cancha?", a: "Sí. Usa Editar en Mis canchas para cambiar dirección, tarifa y servicios, o Deshabilitar para pausarla." },
  { q: "¿Dónde encuentro ayuda adicional o documentación?", a: "Escríbenos al correo o por WhatsApp y te ayudamos con lo que necesites." },
];

const contact = [
  { Icon: IconPhone, text: "+ 51 987654321", href: "tel:+51987654321", w: "lg:w-[282px]" },
  { Icon: IconMail, text: "Soporte@gmail.com", href: "mailto:Soporte@gmail.com", w: "lg:w-[294px]" },
  { Icon: IconWhatsapp, text: "Escríbenos por whatsapp", href: "https://wa.me/51987654321", w: "lg:w-[328px]" },
];

export default function SoportePage() {
  return (
    <div className="lg:pb-[56px] lg:pl-[88px] lg:pr-[90px] lg:pt-[32px]">
      <h1 className="text-[32px] font-bold leading-[48px] text-brand sm:text-[40px]">Soporte</h1>
      <p className="mt-[4px] text-[16px] sm:text-[18px]">
        Si tienes problemas con la pagina web comunicate a los siguientes numero o correo electronico.
      </p>

      <div className="mt-6 flex flex-wrap gap-4 lg:ml-[28px] lg:mt-[38px] lg:gap-x-[96px] lg:[&>*:nth-child(3)]:ml-[-22px]">
        {contact.map(({ Icon, text, href, w }) => (
          <a
            key={text}
            href={href}
            className={`flex h-[78px] items-center gap-[20px] rounded-[8px] border border-[#e3e3e3] bg-white px-[34px] text-[18px] shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-shadow hover:shadow-[0_6px_10px_rgba(0,0,0,0.22)] ${w}`}
          >
            <Icon />
            <span className="max-w-[160px] leading-[22px] sm:max-w-none">{text}</span>
          </a>
        ))}
      </div>

      <h2 className="mt-10 text-center text-[32px] font-medium leading-[48px] text-brand sm:text-[40px] lg:mt-[42px]">Preguntas frecuentes</h2>
      <div className="mx-auto mt-[22px] max-w-[902px]">
        <Faq items={faqs} compact className="" />
      </div>
    </div>
  );
}
