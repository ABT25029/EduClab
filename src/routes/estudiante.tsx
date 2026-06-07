import { createFileRoute } from "@tanstack/react-router";
import { Home, BookOpen, ClipboardList, Award, FolderOpen, Calendar, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { DashboardLayout, type NavItem } from "@/components/DashboardLayout";
import { StatCard } from "@/components/StatCard";

export const Route = createFileRoute("/estudiante")({
  head: () => ({ meta: [{ title: "Panel del Estudiante — EduCloud Virtual" }] }),
  component: StudentDashboard,
});

const nav: NavItem[] = [
  { label: "Inicio", to: "/estudiante", icon: Home },
  { label: "Mis Materias", to: "/estudiante", icon: BookOpen },
  { label: "Tareas", to: "/estudiante", icon: ClipboardList },
  { label: "Calificaciones", to: "/estudiante", icon: Award },
  { label: "Materiales", to: "/estudiante", icon: FolderOpen },
];

const tareas = [
  { materia: "Computación en la Nube", tarea: "Despliegue de microservicio en AWS Lambda", fecha: "12 jun 2026", estado: "Pendiente" },
  { materia: "Ingeniería de Software", tarea: "Documento de arquitectura — Sprint 3", fecha: "15 jun 2026", estado: "En progreso" },
  { materia: "Base de Datos Avanzadas", tarea: "Optimización de consultas SQL", fecha: "18 jun 2026", estado: "Pendiente" },
  { materia: "Inteligencia Artificial", tarea: "Modelo de clasificación con scikit-learn", fecha: "22 jun 2026", estado: "Pendiente" },
];

const estadoStyles: Record<string, string> = {
  Pendiente: "bg-destructive/10 text-destructive",
  "En progreso": "bg-[color:var(--warning)]/15 text-[color:var(--warning)]",
  Entregada: "bg-[color:var(--success)]/10 text-[color:var(--success)]",
};

function StudentDashboard() {
  return (
    <DashboardLayout title="Panel del Estudiante" items={nav} roleLabel="Estudiante">
      {/* Welcome */}
      <div className="rounded-2xl bg-gradient-to-r from-primary to-[oklch(0.42_0.07_250)] p-6 text-primary-foreground shadow-[var(--shadow-card)]">
        <p className="text-xs uppercase tracking-wider text-primary-foreground/70">Bienvenido</p>
        <h1 className="mt-1 text-2xl font-bold md:text-3xl">Carlos Andrés Pérez</h1>
        <p className="text-sm text-primary-foreground/80">Semestre 7 · Ingeniería de Sistemas</p>
        <p className="mt-3 max-w-2xl text-sm text-primary-foreground/80">
          Tienes <strong>3 tareas pendientes</strong> esta semana. Recuerda revisar los nuevos
          materiales publicados en Computación en la Nube.
        </p>
      </div>

      {/* Stats */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Materias Activas" value={5} icon={<BookOpen className="h-5 w-5" />} />
        <StatCard label="Tareas Pendientes" value={3} icon={<AlertCircle className="h-5 w-5" />} accent="destructive" />
        <StatCard label="Promedio" value="4.2" icon={<Award className="h-5 w-5" />} accent="success" />
        <StatCard label="Materiales" value={12} icon={<FolderOpen className="h-5 w-5" />} accent="warning" />
      </div>

      {/* Tasks table */}
      <section className="mt-8 rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
        <header className="flex items-center justify-between border-b border-border px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-foreground">Tareas pendientes</h2>
            <p className="text-xs text-muted-foreground">Próximas entregas del semestre</p>
          </div>
          <Calendar className="h-5 w-5 text-muted-foreground" />
        </header>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-6 py-3 font-semibold">Materia</th>
                <th className="px-6 py-3 font-semibold">Tarea</th>
                <th className="px-6 py-3 font-semibold">Fecha Entrega</th>
                <th className="px-6 py-3 font-semibold">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {tareas.map((t, i) => (
                <tr key={i} className="hover:bg-muted/40">
                  <td className="px-6 py-4 font-medium text-foreground">{t.materia}</td>
                  <td className="px-6 py-4 text-muted-foreground">{t.tarea}</td>
                  <td className="px-6 py-4 text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {t.fecha}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${estadoStyles[t.estado]}`}>
                      {t.estado === "Entregada" && <CheckCircle2 className="h-3 w-3" />}
                      {t.estado}
                    </span>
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
