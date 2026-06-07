import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { GraduationCap, Lock, Mail, Cloud } from "lucide-react";
import { setSession, DEMO_NAMES, type Role } from "@/lib/session";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EduCloud Virtual — Plataforma Académica en la Nube" },
      {
        name: "description",
        content:
          "Accede a EduCloud Virtual, la plataforma académica en la nube para estudiantes, docentes y administradores.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("demo@educloud.edu.co");
  const [password, setPassword] = useState("demo1234");
  const [role, setRole] = useState<Role>("estudiante");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name =
      role === "administrador"
        ? `${DEMO_NAMES.administrador} - Administrador`
        : role === "docente"
          ? DEMO_NAMES.docente
          : `${DEMO_NAMES.estudiante} - Semestre 7`;
    setSession({ role, email, name });
    navigate({ to: role === "estudiante" ? "/estudiante" : role === "docente" ? "/docente" : "/admin" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-primary to-[oklch(0.28_0.05_250)] flex items-center justify-center p-4">
      <div className="w-full max-w-5xl grid md:grid-cols-2 overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-elevated)]">
        {/* Brand panel */}
        <div className="hidden md:flex flex-col justify-between p-10 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/5" />
          <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/5" />
          <div className="relative">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/15 backdrop-blur">
                <Cloud className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold leading-tight">EduCloud Virtual</h1>
                <p className="text-sm text-primary-foreground/70">
                  Plataforma Académica en la Nube
                </p>
              </div>
            </div>
          </div>
          <div className="relative space-y-4">
            <h2 className="text-3xl font-bold leading-tight">
              Educación universitaria, sin límites.
            </h2>
            <p className="text-sm text-primary-foreground/80">
              Gestiona materias, evaluaciones y comunicados desde un solo lugar.
              Acceso seguro para estudiantes, docentes y administradores.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-4">
              {[
                ["245", "Estudiantes"],
                ["32", "Cursos"],
                ["18", "Docentes"],
              ].map(([n, l]) => (
                <div key={l} className="rounded-lg bg-white/10 p-3 backdrop-blur">
                  <p className="text-xl font-bold">{n}</p>
                  <p className="text-[11px] uppercase tracking-wide text-primary-foreground/70">
                    {l}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <p className="relative text-xs text-primary-foreground/60">
            © 2026 EduCloud Virtual · Universidad Digital de Colombia
          </p>
        </div>

        {/* Form panel */}
        <div className="p-8 md:p-10">
          <div className="md:hidden mb-6 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Cloud className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary">EduCloud Virtual</h1>
              <p className="text-xs text-muted-foreground">Plataforma Académica en la Nube</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-foreground">Iniciar sesión</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Ingresa con tus credenciales institucionales.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-foreground">
                Tipo de usuario
              </label>
              <div className="grid grid-cols-3 gap-2 rounded-lg border border-border bg-muted p-1">
                {(["estudiante", "docente", "administrador"] as Role[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`rounded-md px-2 py-2 text-xs font-semibold capitalize transition-all ${
                      role === r
                        ? "bg-primary text-primary-foreground shadow"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {r === "administrador" ? "Admin" : r.charAt(0).toUpperCase() + r.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-foreground">
                Correo institucional
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-input bg-card pl-10 pr-3 py-2.5 text-sm text-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-ring/20"
                  placeholder="usuario@educloud.edu.co"
                />
              </div>
            </div>

            <div>
              <label htmlFor="pass" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-foreground">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="pass"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-input bg-card pl-10 pr-3 py-2.5 text-sm text-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-ring/20"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-[var(--primary-hover)]"
            >
              <GraduationCap className="h-4 w-4" />
              Ingresar a la plataforma
            </button>

            <div className="rounded-lg border border-dashed border-border bg-muted/50 p-3 text-xs text-muted-foreground">
              <p className="font-semibold text-foreground">Credenciales de demostración</p>
              <p className="mt-1">
                Cualquier correo y contraseña te llevará al panel del rol seleccionado.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
