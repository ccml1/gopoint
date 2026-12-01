import { FormActions, FormPage, SelectField, TextField } from "@/components/community";
import { Header } from "@/components/Header";

export const metadata = { title: "Crear Torneo · GoPoint" };

export default function CrearTorneoPaso2Page() {
  return (
    <>
      <Header variant="user" active="/torneos" showName={false} />
      <FormPage title="Crear Torneo">
        <form className="mt-[16px]">
          <div className="grid gap-x-[52px] gap-y-[24px] md:grid-cols-2">
            <TextField id="fecha" label="Fecha" defaultValue="28/07/25" icon />
            <span className="hidden md:block" />
            <TextField id="inicio" label="Hora de inicio" defaultValue="5:00 pm" icon />
            <TextField id="final" label="Hora de final" defaultValue="8:00 pm" icon />
            <TextField id="costo" label="Costo de inscripcion(Por equipo)" defaultValue="S/. 150" />
            <SelectField id="visibilidad" label="Visibilidad" value="Publico" options={["Privado"]} />
          </div>
          <div className="mt-[25px]">
            <TextField id="mensaje" label="Mensaje personal (opcional)" defaultValue="Participa en este gran torneo. Gracias :)" />
          </div>
          <FormActions cancel="Regresar" cancelHref="/torneos/crear" submit="Terminar" submitHref="/torneos" className="mt-[36px]" />
        </form>
      </FormPage>
    </>
  );
}
