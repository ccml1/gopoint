import { FormActions, FormPage, SelectField, TextField } from "@/components/community";
import { Header } from "@/components/Header";

export const metadata = { title: "Disponibilidad para jugar · GoPoint" };

export default function DisponibilidadPage() {
  return (
    <>
      <Header variant="user" showName={false} />
      <FormPage title="Disponibilidad para jugar">
        <form className="mt-[8px]">
          <p className="text-[18px] font-medium leading-[24px] sm:text-[20px]">¿En qué momento y zona estás disponible para jugar?</p>
          <div className="mt-[19px]">
            <TextField id="momento" placeholder="Hoy 8:00om - 10:00pm" defaultValue="Hoy 8:00om - 10:00pm" icon />
          </div>
          <div className="mt-[20px] grid gap-x-[52px] gap-y-[26px] md:grid-cols-2">
            <SelectField id="zona" label="Zona o distrito" value="La Molina" options={["Surco", "Callao", "Santa Anita"]} />
            <SelectField id="deporte" label="Deporte" value="Futbol" options={["Voley", "Basquet"]} />
            <SelectField id="nivel" label="Nivel de juego" value="Intermedio" options={["Principiante", "Avanzado"]} />
            <SelectField id="posicion" label="Posición preferida" value="Delantero" options={["Arquero", "Defensa", "Mediocampista"]} />
          </div>
          <div className="mt-[25px]">
            <TextField id="mensaje" label="Mensaje personal (opcional)" defaultValue="Busco partido amistoso por la noche. Gracias :)" />
          </div>
          <FormActions cancel="Cancelar" cancelHref="/jugadores" submit="Publicar mi disponibilidad" submitHref="/jugadores" submitWidth="w-[340px]" className="mt-[36px]" />
        </form>
      </FormPage>
    </>
  );
}
