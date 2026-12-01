"use client";

import { CreditCard, Loader2, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Method = "tarjeta" | "yape" | "plin";

const methods: { id: Method; title: string; text: string; icon: string }[] = [
  { id: "tarjeta", title: "Tarjeta de crédito o débito", text: "Visa, Mastercard, American Express", icon: "/figma/pago/4a310.png" },
  { id: "yape", title: "Yape", text: "Paga con el código de aprobación de tu app", icon: "/figma/pago/2c42e.png" },
  { id: "plin", title: "Plin", text: "Paga desde la app de tu banco", icon: "/figma/pago/df06d.png" },
];

const group = "overflow-hidden rounded-xl border border-ink-3 focus-within:border-ink";
const cell = "relative block px-3 pb-2 pt-6";
const floatLabel = "pointer-events-none absolute left-3 top-2 text-xs text-ink-2";
const input = "w-full bg-transparent text-base text-ink outline-none placeholder:text-ink-3";

export function PaymentForm({ next }: { next: string }) {
  const router = useRouter();
  const [method, setMethod] = useState<Method>("tarjeta");
  const [card, setCard] = useState("");
  const [exp, setExp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formatCard = (v: string) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExp = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (method === "tarjeta" && card.replace(/\s/g, "").length < 16) {
      setError("Revisa el número de tarjeta: debe tener 16 dígitos.");
      return;
    }
    setError(null);
    setLoading(true);
    setTimeout(() => router.push(next), 900);
  };

  return (
    <form onSubmit={submit} noValidate>
      <section className="border-b border-line pb-8">
        <h2 className="text-[22px] font-semibold">Elige cómo pagar</h2>
        <div role="radiogroup" aria-label="Método de pago" className="mt-6 overflow-hidden rounded-xl border border-ink-3">
          {methods.map((m, i) => {
            const active = method === m.id;
            return (
              <label
                key={m.id}
                className={`flex cursor-pointer items-center gap-4 px-4 py-4 transition-colors ${i > 0 ? "border-t border-ink-3" : ""} ${
                  active ? "bg-surface-2" : "hover:bg-surface-2/60"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.icon} alt="" width={32} height={32} className="size-8 rounded-md object-contain" />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{m.title}</span>
                  <span className="block text-sm text-ink-2">{m.text}</span>
                </span>
                <input type="radio" name="metodo" value={m.id} checked={active} onChange={() => setMethod(m.id)} className="size-5 accent-ink" />
              </label>
            );
          })}
        </div>

        {method === "tarjeta" && (
          <div className="mt-6 animate-fade space-y-4">
            <div className={group}>
              <label className={cell}>
                <span className={floatLabel}>Número de tarjeta</span>
                <span className="flex items-center gap-2">
                  <input
                    required
                    inputMode="numeric"
                    autoComplete="cc-number"
                    value={card}
                    onChange={(e) => setCard(formatCard(e.target.value))}
                    placeholder="0000 0000 0000 0000"
                    aria-invalid={!!error}
                    aria-describedby={error ? "card-error" : undefined}
                    className={`${input} tabular`}
                  />
                  <CreditCard className="size-5 text-ink-2" strokeWidth={1.75} />
                </span>
              </label>
              <div className="grid grid-cols-2 border-t border-ink-3">
                <label className={cell}>
                  <span className={floatLabel}>Vencimiento</span>
                  <input required inputMode="numeric" autoComplete="cc-exp" value={exp} onChange={(e) => setExp(formatExp(e.target.value))} placeholder="MM / AA" className={`${input} tabular`} />
                </label>
                <label className={`${cell} border-l border-ink-3`}>
                  <span className={floatLabel}>CVV</span>
                  <input required inputMode="numeric" autoComplete="cc-csc" maxLength={4} placeholder="123" className={`${input} tabular`} />
                </label>
              </div>
            </div>
            <div className={group}>
              <label className={cell}>
                <span className={floatLabel}>Nombre del titular</span>
                <input required autoComplete="cc-name" placeholder="Como aparece en la tarjeta" className={input} />
              </label>
            </div>
            {error && (
              <p id="card-error" role="alert" className="text-sm font-medium text-danger">
                {error}
              </p>
            )}
          </div>
        )}

        {method !== "tarjeta" && (
          <div className="mt-6 animate-fade space-y-4">
            <div className={group}>
              <label className={cell}>
                <span className={floatLabel}>Número de celular</span>
                <input inputMode="tel" autoComplete="tel" placeholder="987 654 321" className={`${input} tabular`} />
              </label>
              {method === "yape" && (
                <label className={`${cell} border-t border-ink-3`}>
                  <span className={floatLabel}>Código de aprobación</span>
                  <input inputMode="numeric" maxLength={6} placeholder="6 dígitos de tu app Yape" className={`${input} tabular`} />
                </label>
              )}
            </div>
            <p className="text-sm text-ink-2">
              {method === "yape" ? "Lo encuentras en Yape › Menú › Código de aprobación." : "Te enviaremos una solicitud de pago a la app de tu banco."}
            </p>
          </div>
        )}
      </section>

      <section className="border-b border-line py-8">
        <h2 className="text-[22px] font-semibold">Política de cancelación</h2>
        <p className="mt-3 max-w-[65ch] text-ink-2">
          <span className="font-semibold text-ink">Cancelación gratuita hasta 24 horas antes.</span> Después se cobra el 50 % de la reserva. Puedes
          cambiar la hora sin costo si hay disponibilidad.
        </p>
      </section>

      <section className="py-8">
        <h2 className="text-[22px] font-semibold">Reglas básicas</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-2">
          <li>Llega 10 minutos antes de tu hora.</li>
          <li>Usa zapatillas o chimpunes de caucho.</li>
          <li>Respeta el horario: la siguiente reserva empieza puntual.</li>
        </ul>
        <p className="mt-8 text-xs leading-relaxed text-ink-2">
          Al seleccionar el botón, acepto las reglas de la cancha, la política de cancelación y los Términos de GoPoint. Este es un prototipo: no se
          realiza ningún cobro.
        </p>
        <button
          type="submit"
          disabled={loading}
          className="press mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient text-base font-semibold text-white transition-[filter] hover:brightness-110 disabled:cursor-wait disabled:opacity-90 sm:w-auto sm:px-10"
        >
          {loading ? <Loader2 className="size-5 animate-spin" /> : <Lock className="size-4" strokeWidth={2.4} />}
          {loading ? "Procesando pago…" : "Confirmar y pagar"}
        </button>
      </section>
    </form>
  );
}
