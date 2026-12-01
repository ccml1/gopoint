import Image from "next/image";
import Link from "next/link";

const A = "/figma/auth";

/** Pantallas "Login/Register": foto del estadio a la izquierda (800px) y panel gris (#bababa) a la derecha. */
export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh bg-[#bababa] lg:grid-cols-[800px_1fr]">
      <div className="relative hidden overflow-hidden lg:block">
        <Link href="/" aria-label="GoPoint, ir al inicio" className="absolute inset-0">
          <Image src={`${A}/8adb8.png`} alt="" fill priority sizes="800px" className="object-cover object-[50%_42%]" />
        </Link>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

export function SocialButtons({
  label,
  className = "",
  lines = true,
}: {
  label: string;
  className?: string;
  lines?: boolean;
}) {
  return (
    <div className={className}>
      <div className="flex items-center gap-[10px]">
        {lines ? <span aria-hidden className="h-px flex-1 bg-white" /> : <span className="flex-1" />}
        <p className="text-[12px] font-bold text-white/50">{label}</p>
        {lines ? <span aria-hidden className="h-px flex-1 bg-white" /> : <span className="flex-1" />}
      </div>
      <div className="mt-[30px] grid grid-cols-2 gap-[11px]">
        {[
          { name: "Google", icon: `${A}/5703d.svg` },
          { name: "Facebook", icon: `${A}/9c553.svg` },
        ].map((s) => (
          <button
            key={s.name}
            type="button"
            className="flex h-[60px] items-center justify-center gap-[8px] rounded-[6px] border border-white text-[12px] font-bold text-white transition-colors hover:bg-white/15 active:bg-white/25"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.icon} alt="" width={24} height={24} />
            {s.name}
          </button>
        ))}
      </div>
    </div>
  );
}
