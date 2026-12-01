import Link from "next/link";

/* ---------- Piezas compartidas de Explorar Jugadores / Equipos / Torneos ---------- */

export function LevelBadge({ level }: { level: string }) {
  return (
    <p className="flex items-center gap-[6px] text-[16px] leading-[20px]">
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="11" fill="#1e8a08" />
        <path
          d="M12 5.5l1.9 4 4.3.5-3.2 3 .9 4.3L12 15.1 8.1 17.3l.9-4.3-3.2-3 4.3-.5L12 5.5z"
          fill="none"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      {level}
    </p>
  );
}

export function Chevron({ className = "", size = 22 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden className={`pointer-events-none ${className}`}>
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FilterSelect({ id, label, options = [] }: { id: string; label: string; options?: string[] }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        defaultValue=""
        className="h-[38px] w-full appearance-none rounded-[4px] border border-[#5b5b5b] bg-white pl-[12px] pr-8 text-[16px] text-brand outline-none transition-shadow focus:shadow-[0_0_0_3px_rgba(22,116,3,0.18)]"
      >
        <option value="">{label}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <Chevron size={16} className="absolute right-[12px] top-1/2 -translate-y-1/2 text-[#3a3a3a]" />
    </div>
  );
}

export function SearchBox({ id, placeholder, className = "" }: { id: string; placeholder: string; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">
        {placeholder}
      </label>
      <input
        id={id}
        type="search"
        placeholder={placeholder}
        className="h-[58px] w-full rounded-[4px] border border-[#5b5b5b] bg-white px-[18px] text-[16px] outline-none transition-shadow placeholder:text-placeholder focus:shadow-[0_0_0_3px_rgba(22,116,3,0.18)]"
      />
    </div>
  );
}

export const greenBtn =
  "grid h-[54px] place-items-center rounded-[4px] bg-brand text-[20px] text-white transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[0.97]";

export function CallToAction({ question, href }: { question: string; href: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <p className="max-w-[282px] text-[28px] font-medium leading-[39px] sm:text-[32px]">{question}</p>
      <Link href={href} className={`${greenBtn} mt-[46px] w-[184px]`}>
        Comenzar
      </Link>
    </div>
  );
}

/* ---------- Formularios (Disponibilidad, Crear Equipo, Crear Torneo) ---------- */

const control =
  "h-[60px] w-full rounded-[6px] border border-[#3f3f3f] bg-white pl-[18px] text-[16px] text-black outline-none transition-shadow placeholder:text-black focus:border-brand focus:shadow-[0_0_0_3px_rgba(22,116,3,0.18)]";

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-[16px] block text-[20px] font-medium leading-[24px]">
      {children}
    </label>
  );
}

export function CalendarIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden className="pointer-events-none absolute right-[10px] top-1/2 -translate-y-1/2">
      <rect x="3" y="4.5" width="18" height="16" rx="2.5" stroke="#000" strokeWidth="1.6" />
      <path d="M3 9.5h18M8 3v3M16 3v3" stroke="#000" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M7 13h2M11 13h2M15 13h2M7 16.5h2M11 16.5h2M15 16.5h2" stroke="#000" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function TextField({
  id,
  label,
  defaultValue,
  placeholder,
  icon,
}: {
  id: string;
  label?: string;
  defaultValue?: string;
  placeholder?: string;
  icon?: boolean;
}) {
  return (
    <div>
      {label && <Label htmlFor={id}>{label}</Label>}
      <div className="relative">
        <input id={id} defaultValue={defaultValue} placeholder={placeholder} aria-label={label ? undefined : placeholder} className={`${control} ${icon ? "pr-12" : ""}`} />
        {icon && <CalendarIcon />}
      </div>
    </div>
  );
}

export function SelectField({ id, label, value, options }: { id: string; label: string; value: string; options: string[] }) {
  const all = options.includes(value) ? options : [value, ...options];
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <select id={id} defaultValue={value} className={`${control} appearance-none pl-[26px] pr-12`}>
          {all.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <Chevron size={26} className="absolute right-[14px] top-1/2 -translate-y-1/2 text-black" />
      </div>
    </div>
  );
}

export function FormActions({
  cancel,
  cancelHref,
  submit,
  submitHref,
  submitWidth = "w-[234px]",
  className = "",
}: {
  cancel: string;
  cancelHref: string;
  submit: string;
  submitHref: string;
  submitWidth?: string;
  className?: string;
}) {
  const base =
    "grid h-[52px] place-items-center rounded-[6px] text-[20px] text-white transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[0.97]";
  return (
    <div className={`flex flex-wrap justify-center gap-[24px] ${className}`}>
      <Link href={cancelHref} className={`${base} w-[198px] bg-[#b80000]`}>
        {cancel}
      </Link>
      <Link href={submitHref} className={`${base} ${submitWidth} bg-brand`}>
        {submit}
      </Link>
    </div>
  );
}

export function FormPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-[1441px] px-4 pb-16 pt-8 sm:px-6 lg:pl-[222px] lg:pr-[227px] lg:pt-[34px]">
      <h1 className="text-[32px] font-medium leading-[49px] text-brand sm:text-[40px] lg:ml-[2px]">{title}</h1>
      {children}
    </main>
  );
}
