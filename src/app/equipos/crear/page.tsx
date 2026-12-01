import { Chips, Field, Select, StepPage, TextInput } from "@/components/community";

export const metadata = { title: "Crear equipo" };

export default function CrearEquipoPage() {
  return (
    <StepPage title="Crea tu equipo" subtitle="Dale un nombre y cuéntanos qué tipo de jugadores buscas." backHref="/equipos" nextHref="/equipos" nextLabel="Crear equipo">
      <Field id="nombre" label="Nombre del equipo">
        <TextInput id="nombre" required placeholder="Ej. Los Galácticos de La Molina" />
      </Field>
      <div className="grid gap-8 sm:grid-cols-2">
        <Field id="zona" label="Zona o distrito">
          <Select id="zona" value="La Molina" options={["Surco", "Callao", "Santa Anita"]} />
        </Field>
        <Field id="deporte" label="Deporte">
          <Select id="deporte" value="Fútbol" options={["Vóley", "Básquet"]} />
        </Field>
      </div>
      <Field id="jugadores" label="Jugadores por equipo">
        <Chips name="Jugadores por equipo" options={["5", "7", "11"]} initial="5" />
      </Field>
      <Field id="nivel" label="Nivel mínimo">
        <Chips name="Nivel mínimo" options={["Ninguno", "Principiante", "Intermedio", "Avanzado"]} initial="Ninguno" />
      </Field>
      <Field id="mensaje" label="Mensaje (opcional)">
        <TextInput id="mensaje" defaultValue="Busco gente para armar equipo. ¡Gracias!" />
      </Field>
    </StepPage>
  );
}
