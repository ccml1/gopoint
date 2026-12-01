import { FormActions, FormPage, SelectField, TextField } from "@/components/community";
import { Header } from "@/components/Header";

export const metadata = { title: "Crear Equipo · GoPoint" };

export default function CrearEquipoPage() {
  return (
    <>
      <Header variant="user" active="/equipos" showName={false} />
      <FormPage title="Crear Equipo">
        <form className="mt-[16px]">
          <TextField id="nombre" label="Nombre del Equipo" placeholder="Nombre del Equipo" />
          <div className="mt-[20px] grid gap-x-[52px] gap-y-[26px] md:grid-cols-2">
            <SelectField id="zona" label="Zona o distrito" value="La Molina" options={["Surco", "Callao", "Santa Anita"]} />
            <SelectField id="deporte" label="Deporte" value="Futbol" options={["Voley", "Basquet"]} />
            <SelectField id="jugadores" label="Jugadores" value="5" options={["7", "11"]} />
            <SelectField id="nivel" label="Nivel Minimo" value="Ninguno" options={["Principiante", "Intermedio", "Avanzado"]} />
          </div>
          <div className="mt-[25px]">
            <TextField id="mensaje" label="Mensaje personal (opcional)" defaultValue="Busco gente para hacer equipo. Gracias :)" />
          </div>
          <FormActions cancel="Cancelar" cancelHref="/equipos" submit="Crear" submitHref="/equipos" className="mt-[36px]" />
        </form>
      </FormPage>
    </>
  );
}
