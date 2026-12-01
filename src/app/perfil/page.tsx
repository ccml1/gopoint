import { Header } from "@/components/Header";
import { user } from "@/lib/data";

export const metadata = { title: "Perfil · GoPoint" };

function Chevron() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden className="pointer-events-none absolute right-[20px] top-1/2 -translate-y-1/2">
      <path d="M19.92 8.95l-6.52 6.52c-.77.77-2.03.77-2.8 0L4.08 8.95" stroke="#979797" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const field =
  "h-[52px] w-full rounded-[4px] border border-transparent bg-[#f6f6f6] px-[20px] text-[16px] text-black outline-none transition-[border-color,box-shadow] placeholder:text-placeholder focus:border-brand focus:bg-white focus:shadow-[0_0_0_3px_rgba(22,116,3,0.15)]";

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-[16px] block text-[16px] font-medium leading-[20px]">
      {children}
    </label>
  );
}

// Pantallas "Perfil - Jugador" y "Perfil - Jugador 2" (?menu=abierto muestra el menú de cuenta desplegado).
export default async function PerfilPage({ searchParams }: { searchParams: Promise<{ menu?: string }> }) {
  const { menu } = await searchParams;
  return (
    <>
      <Header variant="user" nav={false} hideHostLink menuOpen={menu === "abierto"} key={menu ?? "base"} />
      <main className="mx-auto max-w-[1441px] px-4 pb-24 pt-8 sm:px-6 lg:pl-[107px] lg:pr-[115px] lg:pt-[45px]">
        <h1 className="text-[32px] font-medium leading-[39px] text-brand lg:ml-[2px]">Perfil</h1>

        <div className="mt-[16px] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-[20px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={user.avatar} alt="" width={105} height={105} className="-ml-[5px] size-[96px] rounded-full object-cover sm:size-[105px]" />
            <div>
              <p className="text-[20px] font-semibold leading-[30px]">{user.name}</p>
              <p className="text-[14px] leading-[24px] text-placeholder">JG-0000152</p>
            </div>
          </div>
          <button
            type="button"
            className="h-[44px] w-[93px] rounded-[6px] bg-brand text-[16px] font-medium text-white transition-[filter,transform] hover:brightness-110 active:scale-[0.97]"
          >
            Editar
          </button>
        </div>

        <form className="mt-[30px] grid gap-x-[32px] gap-y-[24px] md:grid-cols-2">
          <div>
            <Label htmlFor="nombres">Nombres</Label>
            <input id="nombres" defaultValue="Anthony" className={`${field} text-placeholder`} />
          </div>
          <div>
            <Label htmlFor="apellidos">Apellidos</Label>
            <input id="apellidos" className={field} />
          </div>
          <div>
            <Label htmlFor="genero">Genero</Label>
            <div className="relative">
              <select id="genero" defaultValue="Masculino" className={`${field} appearance-none text-placeholder`}>
                <option>Masculino</option>
                <option>Femenino</option>
                <option>Prefiero no decirlo</option>
              </select>
              <Chevron />
            </div>
          </div>
          <div>
            <Label htmlFor="telefono">Numero Telefonico</Label>
            <input id="telefono" type="tel" className={field} />
          </div>
          <div>
            <Label htmlFor="departamento">Departamento</Label>
            <div className="relative">
              <select id="departamento" defaultValue="Lima" className={`${field} appearance-none text-placeholder`}>
                <option>Lima</option>
                <option>Arequipa</option>
                <option>Cusco</option>
              </select>
              <Chevron />
            </div>
          </div>
          <div>
            <Label htmlFor="distrito">Distrito</Label>
            <input id="distrito" defaultValue="La Molina" className={`${field} text-placeholder`} />
          </div>
        </form>

        <h2 className="mt-[32px] text-[18px] font-semibold leading-[22px]">Correo Electronico</h2>
        <div className="mt-[25px] flex items-center gap-[20px]">
          <span aria-hidden className="size-[48px] rounded-full bg-[#e8eefc]" />
          <span className="text-[16px] leading-[24px]">anthony12@gmail.com</span>
        </div>
      </main>
    </>
  );
}
