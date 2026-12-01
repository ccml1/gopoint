"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";

/**
 * Diálogo modal: en escritorio aparece centrado; en el celular sube como hoja desde abajo
 * (entra y sale por el mismo camino). Bloquea el scroll, cierra con Esc y devuelve el foco.
 */
export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  size = "md",
  full = false,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  /** Ocupa toda la pantalla (galería de fotos). */
  full?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])',
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    requestAnimationFrame(() => ref.current?.querySelector<HTMLElement>("[data-autofocus],button")?.focus());
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  const width = { sm: "md:max-w-[420px]", md: "md:max-w-[568px]", lg: "md:max-w-[780px]" }[size];

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center md:items-center md:p-6">
      <div className="absolute inset-0 animate-fade bg-black/50" onClick={onClose} aria-hidden />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        className={`relative flex w-full flex-col bg-white ${
          full
            ? "h-dvh animate-fade"
            : `max-h-[92dvh] animate-sheet rounded-t-2xl md:animate-pop md:rounded-2xl ${width}`
        }`}
      >
        <header className="relative flex h-16 shrink-0 items-center justify-center border-b border-line-soft px-14">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="press absolute left-4 grid size-9 place-items-center rounded-full hover:bg-surface-3"
          >
            <X className="size-[18px]" strokeWidth={2.2} />
          </button>
          {title && (
            <h2 id={titleId} className="truncate text-base font-bold">
              {title}
            </h2>
          )}
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
        {footer && <footer className="shrink-0 border-t border-line-soft px-6 py-4">{footer}</footer>}
      </div>
    </div>
  );
}
