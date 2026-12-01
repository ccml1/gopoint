import { AuthShell, LoginForm } from "@/components/site/Auth";

export const metadata = { title: "Iniciar sesión" };

export default function LoginPage() {
  return (
    <AuthShell quote="Tu próximo partido está a dos toques.">
      <LoginForm />
    </AuthShell>
  );
}
