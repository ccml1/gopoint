import { Chips, Field, StepPage, TextInput } from "@/components/community";

export const metadata = { title: "Crear torneo" };

export default function CrearTorneoPaso2Page() {
  return (
    <StepPage title="Fecha, horario e inscripción" step={2} steps={2} backHref="/torneos/crear" backLabel="Atrás" nextHref="/torneos" nextLabel="Publicar torneo">
      <Field id="fecha" label="Fecha">
        <TextInput id="fecha" type="date" defaultValue="2025-07-28" />
      </Field>
      <div className="grid gap-8 sm:grid-cols-2">
        <Field id="inicio" label="Hora de inicio">
          <TextInput id="inicio" type="time" defaultValue="17:00" />
        </Field>
        <Field id="final" label="Hora de fin">
          <TextInput id="final" type="time" defaultValue="20:00" />
        </Field>
      </div>
      <Field id="costo" label="Inscripción por equipo (S/)">
        <TextInput id="costo" inputMode="numeric" defaultValue="150" />
      </Field>
      <Field id="visibilidad" label="Visibilidad">
        <Chips name="Visibilidad" options={["Público", "Solo con invitación"]} initial="Público" />
      </Field>
      <Field id="mensaje" label="Mensaje para los equipos (opcional)">
        <TextInput id="mensaje" defaultValue="Participa en este gran torneo. ¡Te esperamos!" />
      </Field>
    </StepPage>
  );
}
