import { Chips, Field, Select, StepPage, TextInput } from "@/components/community";

export const metadata = { title: "Publicar disponibilidad" };

export default function DisponibilidadPage() {
  return (
    <StepPage title="¿Cuándo y dónde quieres jugar?" subtitle="Los equipos que buscan jugadores verán tu disponibilidad." backHref="/jugadores" nextHref="/jugadores" nextLabel="Publicar">
      <Field id="momento" label="Día y horario">
        <TextInput id="momento" defaultValue="Hoy, 8:00 p. m. – 10:00 p. m." />
      </Field>
      <div className="grid gap-8 sm:grid-cols-2">
        <Field id="zona" label="Zona o distrito">
          <Select id="zona" value="La Molina" options={["Surco", "Callao", "Santa Anita"]} />
        </Field>
        <Field id="deporte" label="Deporte">
          <Select id="deporte" value="Fútbol" options={["Vóley", "Básquet"]} />
        </Field>
      </div>
      <Field id="nivel" label="Nivel de juego">
        <Chips name="Nivel de juego" options={["Principiante", "Intermedio", "Avanzado"]} initial="Intermedio" />
      </Field>
      <Field id="posicion" label="Posición preferida">
        <Chips name="Posición preferida" options={["Arquero", "Defensa", "Mediocampista", "Delantero"]} initial="Delantero" />
      </Field>
      <Field id="mensaje" label="Mensaje (opcional)" hint="Cuéntales algo sobre cómo te gusta jugar.">
        <TextInput id="mensaje" defaultValue="Busco partido amistoso por la noche. ¡Gracias!" />
      </Field>
    </StepPage>
  );
}
