import { createFileRoute } from "@tanstack/react-router";
import { Home, Users, BookOpen, BarChart3, Settings, GraduationCap, UserCheck, Pencil, Trash2 } from "lucide-react";
import { DashboardLayout, type NavItem } from "@/components/DashboardLayout";
import { StatCard } from "@/components/StatCard";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Panel del Administrador — EduCloud Virtual" }] }),
  component: AdminDashboard,
});

const nav: NavItem[] = [
  { label: "Inicio", to: "/admin", icon: Home },
  { label: "Usuarios", to: "/admin", icon: Users },
  { label: "Cursos", to: "/admin", icon: BookOpen },
  { label: "Reportes", to: "/admin", icon: BarChart3 },
  { label: "Configuración", to: "/admin", icon: Settings },
];

const usuarios = [
  { nombre: "Carlos Andrés Pérez", correo: "carlos.perez@educloud.edu.co", rol: "Estudiante", estado: "Activo" },
  { nombre: "María Fernanda López", correo: "maria.lopez@educloud.edu.co", rol: "Docente", estado: "Activo" },
  { nombre: "Laura Camila Rodríguez", correo: "laura.rodriguez@educloud.edu.co", rol: "Estudiante", estado: "Activo" },
  { nombre: "Jorge Iván Quintero", correo: "jorge.quintero@educloud.edu.co", rol: "Docente", estado: "Inactivo" },
  { nombre: "Alejandro Barajas", correo: "alejandro.barajas@educloud.edu.co", rol: "Administrador", estado: "Activo" },
  { nombre: "Daniela Salazar Ruiz", correo: "daniela.salazar@educloud.edu.co", rol: "Estudiante", estado: "Activo" },
  { nombre: "Andrés Mauricio Gómez", correo: "andres.gomez@educloud.edu.co", rol: "Docente", estado: "Activo" },
];

const rolStyles: Record<string, string> = {
  Estudiante: "bg-primary/10 text-primary",
  Docente: "bg-[color:var(--success)]/10 text-[color:var(--success)]",
  Administrador: "bg-[color:var(--warning)]/15 text-[color:var(--warning)]",
};

function AdminDashboard() {
  return (
    <DashboardLayout title="Panel Administrativo" items={nav} roleLabel="Administrador">
      <div className="rounded-2xl bg-gradient-to-r from-primary to-[oklch(0.42_0.07_250)] p-6 text-primary-foreground shadow-[var(--shadow-card)]">
        <p className="text-xs uppercase tracking-wider text-primary-foreground/70">Bienvenido</p>
        <h1 className="mt-1 text-2xl font-bold md:text-3xl">Alejandro Barajas</h1>
        <p className="text-sm text-primary-foreground/80">Administrador General de la Plataforma</p>
        <p className="mt-3 max-w-2xl text-sm text-primary-foreground/80">
          Hay <strong>3 solicitudes de registro</strong> y <strong>2 reportes</strong> pendientes
          de revisión.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Estudiantes" value={245} icon={<GraduationCap className="h-5 w-5" />} />
        <StatCard label="Total Docentes" value={18} icon={<Users className="h-5 w-5" />} accent="success" />
        <StatCard label="Cursos Activos" value={32} icon={<BookOpen className="h-5 w-5" />} accent="warning" />
        <StatCard label="Usuarios Activos" value={198} icon={<UserCheck className="h-5 w-5" />} />
      </div>

      <section className="mt-8 rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
        <header className="flex items-center justify-between border-b border-border px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-foreground">Gestión de usuarios</h2>
            <p className="text-xs text-muted-foreground">Estudiantes, docentes y administradores</p>
          </div>
          <button className="rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:bg-[var(--primary-hover)]">
            + Nuevo usuario
          </button>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-6 py-3 font-semibold">Nombre</th>
                <th className="px-6 py-3 font-semibold">Correo</th>
                <th className="px-6 py-3 font-semibold">Rol</th>
                <th className="px-6 py-3 font-semibold">Estado</th>
                <th className="px-6 py-3 font-semibold text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {usuarios.map((u, i) => (
                <tr key={i} className="hover:bg-muted/40">
                  <td className="px-6 py-4 font-medium text-foreground">{u.nombre}</td>
                  <td className="px-6 py-4 text-muted-foreground">{u.correo}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${rolStyles[u.rol]}`}>
                      {u.rol}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${u.estado === "Activo" ? "text-[color:var(--success)]" : "text-muted-foreground"}`}>
                      <span className={`h-2 w-2 rounded-full ${u.estado === "Activo" ? "bg-[color:var(--success)]" : "bg-muted-foreground/50"}`} />
                      {u.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="inline-flex gap-1">
                      <button className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-primary" aria-label="Editar">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button className="rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive" aria-label="Eliminar">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardLayout>
  );
}
