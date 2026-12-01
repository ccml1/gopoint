"use client";

import { useState } from "react";

/** "Compatir" y "Guardar" de la pantalla Reserva (texto tal cual en Figma). */
export function CourtActions() {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: document.title, url: location.href });
      else {
        await navigator.clipboard.writeText(location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      /* el usuario canceló */
    }
  };

  return (
    <div className="flex items-center gap-[61px] text-[16px] text-[#6d6c6c]">
      <button type="button" onClick={share} className="flex min-h-[44px] items-center gap-[8px] hover:text-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/figma/reserva/ff131.png" alt="" width={15} height={21} className="h-[21px] w-[15px]" />
        <span className="underline decoration-from-font" aria-live="polite">
          {copied ? "Enlace copiado" : "Compatir"}
        </span>
      </button>
      <button
        type="button"
        aria-pressed={saved}
        onClick={() => setSaved((v) => !v)}
        className={`min-h-[44px] underline decoration-from-font hover:text-black ${saved ? "font-semibold text-brand" : ""}`}
      >
        {saved ? "Guardado" : "Guardar"}
      </button>
    </div>
  );
}
