// Iconos de línea para el panel del Socio (aproximan los pictogramas del prototipo).
type P = { className?: string; size?: number };

const base = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className,
});

export const IconDashboard = ({ size = 36, className }: P) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 12l4-4M6.5 12h1.2M16.3 12h1.2M12 6.5v1.2M8.1 8.1l.8.8" />
    <circle cx="12" cy="12" r="1.2" />
  </svg>
);

export const IconCalendar = ({ size = 36, className }: P) => (
  <svg {...base(size, className)}>
    <rect x="3" y="4.5" width="18" height="16" rx="2" />
    <path d="M3 9h18M8 3v3M16 3v3" />
    <path d="M6.5 12.5h2M10.9 12.5h2.2M15.5 12.5h2M6.5 16h2M10.9 16h2.2M15.5 16h2" />
  </svg>
);

export const IconStadium = ({ size = 36, className }: P) => (
  <svg {...base(size, className)}>
    <ellipse cx="12" cy="8" rx="9" ry="3.5" />
    <path d="M3 8v8c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V8" />
    <path d="M6 10.8v6.9M9 11.4v7.8M12 11.5v8M15 11.4v7.8M18 10.8v6.9" />
  </svg>
);

export const IconPay = ({ size = 36, className }: P) => (
  <svg {...base(size, className)}>
    <circle cx="13" cy="7" r="4" />
    <path d="M13 5.2v3.6M11.8 6h2a.8.8 0 010 1.6h-1.6a.8.8 0 000 1.6h2" />
    <path d="M2.5 15.5h3l3.2-1.5h3.8a1.3 1.3 0 010 2.6H9.6M12.6 16.4l4.8-2.1a1.4 1.4 0 011.3 2.4l-6.2 3.8H2.5" />
  </svg>
);

export const IconSupport = ({ size = 36, className }: P) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="9" r="4" />
    <path d="M6.5 9.5V8.6a5.5 5.5 0 0111 0v.9M17.5 9.5v1.6a2 2 0 01-2 2h-1.3" />
    <rect x="5.4" y="8.5" width="1.6" height="3" rx=".8" />
    <rect x="17" y="8.5" width="1.6" height="3" rx=".8" />
    <path d="M4.5 21c.6-3.6 3.8-6 7.5-6s6.9 2.4 7.5 6" />
  </svg>
);

export const IconUser = ({ size = 36, className }: P) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c.7-4 4-6.5 8-6.5s7.3 2.5 8 6.5" />
  </svg>
);

export const IconLogout = ({ size = 32, className }: P) => (
  <svg {...base(size, className)} strokeWidth={1.8}>
    <path d="M14 4H6a1 1 0 00-1 1v14a1 1 0 001 1h8" />
    <path d="M10 12h10M16.5 8.5L20 12l-3.5 3.5" />
  </svg>
);

export const IconSearch = ({ size = 18, className }: P) => (
  <svg {...base(size, className)} strokeWidth={2}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M20 20l-4.2-4.2" />
  </svg>
);

export const IconChevron = ({ size = 22, className }: P) => (
  <svg {...base(size, className)} strokeWidth={2.2}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const IconPlus = ({ size = 20, className }: P) => (
  <svg {...base(size, className)} strokeWidth={2.6}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconEdit = ({ size = 22, className }: P) => (
  <svg {...base(size, className)} strokeWidth={2}>
    <path d="M11 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2v-5" />
    <path d="M17.6 3.6a2 2 0 012.8 2.8L12 14.8l-3.6.8.8-3.6 8.4-8.4z" />
  </svg>
);

export const IconXCircle = ({ size = 22, className }: P) => (
  <svg {...base(size, className)} strokeWidth={2}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9 9l6 6M15 9l-6 6" />
  </svg>
);

export const IconMoney = ({ size = 22, className }: P) => (
  <svg {...base(size, className)} strokeWidth={1.6}>
    <path d="M9 3h6l-1.5 3h-3L9 3z" />
    <path d="M10.5 6C6 8.5 4 12.5 4 15.5 4 19 7 21 12 21s8-2 8-5.5c0-3-2-7-6.5-9.5" />
    <path d="M12 10.5v6M10.5 12h2.3a1 1 0 010 2h-1.6a1 1 0 000 2h2.3" />
  </svg>
);

export const IconPhone = ({ size = 28, className }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className={className} fill="currentColor">
    <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" />
  </svg>
);

export const IconMail = ({ size = 30, className }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className={className} fill="currentColor">
    <path d="M2 5h20v14H2V5zm2 2v.5l8 5 8-5V7l-8 5-8-5z" />
  </svg>
);

export const IconWhatsapp = ({ size = 30, className }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth={1.6}>
    <path d="M4.2 19.8l1.1-3.9A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1l-3.8.3z" strokeLinejoin="round" />
    <path d="M9.2 8.4c.2-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.1-.1.3 0 .5a6 6 0 002.7 2.5c.2.1.4.1.5-.1l.6-.7c.1-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .9-.7 1.8-1.8 1.8-2.6 0-6.3-3.3-6.3-6 0-.8.3-1.5.9-2z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconCheckCircle = ({ size = 16, className }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className={className}>
    <circle cx="12" cy="12" r="10" fill="currentColor" />
    <path d="M7.5 12.5l3 3 6-6.5" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconWarnCircle = ({ size = 16, className }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className={className}>
    <circle cx="12" cy="12" r="10" fill="currentColor" />
    <path d="M7.5 12.5l3 3 6-6.5" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconXFilled = ({ size = 16, className }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className={className}>
    <circle cx="12" cy="12" r="10" fill="currentColor" />
    <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);
