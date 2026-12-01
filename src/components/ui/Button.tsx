import Link from "next/link";

type Variant = "primary" | "dark" | "outline" | "ghost" | "danger";

const styles: Record<Variant, string> = {
  primary: "bg-brand-gradient text-white hover:brightness-110",
  dark: "bg-ink text-white hover:bg-black",
  outline: "border border-ink bg-white text-ink hover:bg-surface-2",
  ghost: "text-ink hover:bg-surface-3",
  danger: "border border-danger bg-white text-danger hover:bg-danger-50",
};

const sizes = {
  sm: "h-9 px-3.5 text-sm rounded-lg",
  md: "h-12 px-6 text-base rounded-lg",
  lg: "h-14 px-6 text-base rounded-xl",
};

export function buttonClass(variant: Variant = "primary", size: keyof typeof sizes = "md", extra = "") {
  return `press inline-flex items-center justify-center gap-2 font-semibold transition-[background-color,filter,box-shadow] duration-200 disabled:cursor-not-allowed disabled:opacity-40 ${styles[variant]} ${sizes[size]} ${extra}`;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: keyof typeof sizes }) {
  return <button className={buttonClass(variant, size, className)} {...props} />;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  size?: keyof typeof sizes;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)}>
      {children}
    </Link>
  );
}
