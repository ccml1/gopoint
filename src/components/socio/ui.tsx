export function StatusBadge({ status }: { status: string }) {
  const tone =
    status === "Confirmado" || status === "Pago completo" || status === "Activa"
      ? "bg-brand-50 text-brand-700"
      : status === "Pendiente" || status === "Pausada"
        ? "bg-warning-50 text-warning"
        : "bg-danger-50 text-danger";
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${tone}`}>{status}</span>;
}

export function PageTitle({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[32px] font-bold tracking-[-0.025em]">{title}</h1>
        {subtitle && <p className="mt-1 text-ink-2">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export const panel = "rounded-2xl border border-line bg-white";
