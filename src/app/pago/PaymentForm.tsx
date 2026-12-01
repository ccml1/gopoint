"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Method = "tarjeta" | "yape" | "plin";

const P = "/figma/pago";

function Field({
  id,
  label,
  required,
  className = "",
  inputClass = "",
  ...input
}: {
  id: string;
  label: string;
  required?: boolean;
  className?: string;
  inputClass?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[17px] sm:whitespace-nowrap sm:text-[19px] font-[510] leading-[22px]">
        {label}
        {required && <span className="text-[#ff1b1b]"> *</span>}
      </label>
      <input
        id={id}
        required={required}
        className={`mt-[12px] h-[48px] w-full rounded-[10px] border border-[#3f3f3f] bg-white px-[16px] text-[18px] text-black outline-none transition-shadow placeholder:text-[#3f3f3f] focus:border-brand focus:shadow-[0_0_0_3px_rgba(22,116,3,0.18)] ${inputClass}`}
        {...input}
      />
    </div>
  );
}

function MethodButton({
  active,
  onClick,
  children,
  className = "",
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onClick}
      className={`flex h-[55px] items-center rounded-[10px] border bg-white text-[20px] font-[510] shadow-card transition-[border-color,box-shadow] hover:shadow-[0_4px_8px_rgba(0,0,0,0.25)] ${
        active ? "border-brand ring-2 ring-brand/25" : "border-[#3f3f3f]"
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function PaymentForm() {
  const router = useRouter();
  const [method, setMethod] = useState<Method>("tarjeta");
  const [card, setCard] = useState("");
  const [exp, setExp] = useState("");

  const formatCard = (v: string) =>
    v
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();
  const formatExp = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d;
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push("/pago/resumen");
      }}
      className="w-full lg:w-[520px]"
    >
      <div className="font-sf rounded-[16px] bg-white px-5 pb-[35px] pt-[10px] shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:px-[58px] lg:h-[540px]">
        <h1 className="font-sans text-[24px] font-semibold tracking-normal sm:-ml-[28px]">Método de pago</h1>

        <div role="radiogroup" aria-label="Método de pago" className="contents">
          <MethodButton
            active={method === "tarjeta"}
            onClick={() => setMethod("tarjeta")}
            className="mt-[11px] w-full max-w-[334px] pl-[17px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${P}/4b061.png`}
              alt=""
              width={34}
              height={34}
              className={`size-[34px] transition-opacity ${method === "tarjeta" ? "" : "opacity-30"}`}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${P}/4a310.png`} alt="" width={43} height={43} className="ml-4 size-[43px] sm:ml-[29px]" />
            <span className="ml-[14px]">Tarjeta de crédito</span>
          </MethodButton>

          <fieldset disabled={method !== "tarjeta"} className="transition-opacity disabled:opacity-50">
            <Field id="titular" label="Nombre del titular" required placeholder="Nombre" autoComplete="cc-name" className="mt-[13px]" />
            <Field
              id="numero"
              label="Número de tarjeta"
              required
              placeholder="0000 0000 0000 0000"
              inputMode="numeric"
              autoComplete="cc-number"
              value={card}
              onChange={(e) => setCard(formatCard(e.target.value))}
              className="mt-[24px]"
              inputClass="tabular"
            />
            <div className="mt-[26px] flex items-end gap-4 sm:gap-[55px]">
              <Field
                id="exp"
                label="Fecha de expiración"
                required
                placeholder="00 / 00"
                inputMode="numeric"
                autoComplete="cc-exp"
                value={exp}
                onChange={(e) => setExp(formatExp(e.target.value))}
                className="min-w-0 flex-1 sm:w-[166px] sm:flex-none"
                inputClass="text-center tabular"
              />
              <Field
                id="cvv"
                label="CVV"
                placeholder="123"
                inputMode="numeric"
                maxLength={4}
                autoComplete="cc-csc"
                className="min-w-0 flex-1 sm:w-[152px] sm:flex-none"
              />
            </div>
          </fieldset>

          <div className="mt-[36px] grid grid-cols-2 gap-3 sm:flex sm:gap-[45px]">
            <MethodButton active={method === "yape"} onClick={() => setMethod("yape")} className="w-full justify-center sm:w-[181px] sm:justify-start sm:pl-[31px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${P}/2c42e.png`} alt="" width={40} height={40} className="size-[40px]" />
              <span className="ml-3 sm:ml-[23px]">Yape</span>
            </MethodButton>
            <MethodButton active={method === "plin"} onClick={() => setMethod("plin")} className="w-full justify-center sm:w-[181px] sm:justify-start sm:pl-[25px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${P}/df06d.png`} alt="" width={46} height={46} className="size-[46px]" />
              <span className="ml-3 sm:ml-[53px]">Plin</span>
            </MethodButton>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mx-auto mt-[33px] grid h-[75px] w-full max-w-[359px] place-items-center rounded-[5px] bg-brand text-[24px] font-bold text-white transition-[filter,transform] hover:brightness-110 active:scale-[0.98] lg:ml-[89px]"
      >
        Pagar
      </button>
    </form>
  );
}
