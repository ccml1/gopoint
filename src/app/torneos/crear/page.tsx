import { FormActions, FormPage, SelectField, TextField } from "@/components/community";
import { Header } from "@/components/Header";

export const metadata = { title: "Crear Torneo · GoPoint" };

export default function CrearTorneoPage() {
  return (
    <>
      <Header variant="user" active="/torneos" showName={false} />
      <FormPage title="Crear Torneo">
        <form className="mt-[16px] grid gap-x-[52px] gap-y-[24px] md:grid-cols-2">
          <TextField id="nombre" label="Nombre del Torneo" placeholder="Nombre del Torneo" />
          <TextField id="premio" label="Premio" defaultValue="700" />
          <TextField id="cancha" label="Cancha" defaultValue="Las Praderas, La Molina" />
          <SelectField id="deporte" label="Deporte" value="Futbol 7" options={["Futbol 11", "Voley 7"]} />
          <SelectField id="equipos" label="Equipos" value="8" options={["4", "16"]} />
          <SelectField id="nivel" label="Nivel Minimo" value="Ninguno" options={["Principiante", "Intermedio", "Avanzado"]} />
          <FormActions cancel="Cancelar" cancelHref="/torneos" submit="Siguiente" submitHref="/torneos/crear/paso-2" className="mt-[44px] md:col-span-2 md:-ml-[64px]" />
        </form>
      </FormPage>
    </>
  );
}
