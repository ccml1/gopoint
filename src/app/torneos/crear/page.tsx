import { Chips, Field, Select, StepPage, TextInput } from "@/components/community";

export const metadata = { title: "Crear torneo" };

export default function CrearTorneoPage() {
  return (
    <StepPage title="Lo básico de tu torneo" step={1} steps={2} backHref="/torneos" backLabel="Cancelar" nextHref="/torneos/crear/paso-2" nextLabel="Siguiente">
      <Field id="nombre" label="Nombre del torneo">
        <TextInput id="nombre" required placeholder="Ej. Copa Primavera" />
      </Field>
      <div className="grid gap-8 sm:grid-cols-2">
        <Field id="cancha" label="Cancha">
          <Select id="cancha" value="Las Praderas, La Molina" options={["Deportop Sede Javier Prado", "Arena Santa Anita"]} />
        </Field>
        <Field id="deporte" label="Deporte">
          <Select id="deporte" value="Fútbol 7" options={["Fútbol 5", "Fútbol 11", "Vóley"]} />
        </Field>
      </div>
      <Field id="premio" label="Premio (S/)" hint="Lo verán los equipos antes de inscribirse.">
        <TextInput id="premio" inputMode="numeric" defaultValue="700" />
      </Field>
      <Field id="equipos" label="Número de equipos">
        <Chips name="Número de equipos" options={["4", "8", "16"]} initial="8" />
      </Field>
      <Field id="nivel" label="Nivel mínimo">
        <Chips name="Nivel mínimo" options={["Ninguno", "Principiante", "Intermedio", "Avanzado"]} initial="Ninguno" />
      </Field>
    </StepPage>
  );
}
