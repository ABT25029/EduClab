import { createFileRoute } from "@tanstack/react-router";
import { Home, BookOpen, Upload, FileCheck, Award, Megaphone, Users, GraduationCap } from "lucide-react";
import { DashboardLayout, type NavItem } from "@/components/DashboardLayout";
import { StatCard } from "@/components/StatCard";

export const Route = createFileRoute("/docente")({
  head: () => ({ meta: [{ title: "Panel del Docente — EduCloud Virtual" }] }),
  component: TeacherDashboard,
});

const nav: NavItem[] = [
  { label: "Inicio", to: "/docente", icon: Home },
  { label: "Mis Cursos", to: "/docente", icon: BookOpen },
  { label: "Publicar Material", to: "/docente", icon: Upload },
  { label: "Evaluaciones", to: "/docente", icon: FileCheck },
  { label: "Calificaciones", to: "/docente", icon: Award },
  { label: "Comunicados", to: "/docente", icon: Megaphone },
];

const cursos = [
  { curso: "Computación en la Nube", codigo: "ISIS-742", estudiantes: 32, estado: "Activo" },
  { curso: "Ingeniería de Software II", codigo: "ISIS-518", estudiantes: 28, estado: "Activo" },
  { curso: "Base de Datos Avanzadas", codigo: "ISIS-624", estudiantes: 27, estado: "Activo" },
  { curso: "Arquitectura de Software", codigo: "ISIS-731", estudiantes: 21, estado: "En revisión" },
];

const estadoStyles: Record<string, string> = {
  Activo: "bg-[color:var(--success)]/10 text-[color:var(--success)]",
  "En revisión": "bg-[color:var(--warning)]/15 text-[color:var(--warning)]",
  Cerrado: "bg-muted text-muted-foreground",
};

function TeacherDashboard() {
  return (
    <DashboardLayout title="Panel del Docente" items={nav} roleLabel="Docente">
      <div className="rounded-2xl bg-gradient-to-r from-primary to-[oklch(0.42_0.07_250)] p-6 text-primary-foreground shadow-[var(--shadow-card)]">
        <p className="text-xs uppercase tracking-wider text-primary-foreground/70">Bienvenida</p>
        <h1 className="mt-1 text-2xl font-bold md:text-3xl">María Fernanda López</h1>
        <p className="text-sm text-primary-foreground/80">Docente · Facultad de Ingeniería de Sistemas</p>
        <p className="mt-3 max-w-2xl text-sm text-primary-foreground/80">
          Tienes <strong>5 evaluaciones</strong> programadas y <strong>12 entregas</strong> por
          calificar esta semana.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Cursos Activos" value={3} icon={<BookOpen className="h-5 w-5" />} />
        <StatCard label="Estudiantes" value={87} icon={<Users className="h-5 w-5" />} accent="success" />
        <StatCard label="Evaluaciones" value={5} icon={<FileCheck className="h-5 w-5" />} accent="warning" />
        <StatCard label="Materiales Publicados" value={24} icon={<Upload className="h-5 w-5" />} />
      </div>

      <section className="mt-8 rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
        <header className="flex items-center justify-between border-b border-border px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-foreground">Mis cursos activos</h2>
            <p className="text-xs text-muted-foreground">Periodo académico 2026-I</p>
          </div>
          <GraduationCap className="h-5 w-5 text-muted-foreground" />
        </header>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-6 py-3 font-semibold">Curso</th>
                <th className="px-6 py-3 font-semibold">Código</th>
                <th className="px-6 py-3 font-semibold">Estudiantes</th>
                <th className="px-6 py-3 font-semibold">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {cursos.map((c, i) => (
                <tr key={i} className="hover:bg-muted/40">
                  <td className="px-6 py-4 font-medium text-foreground">{c.curso}</td>
                  <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{c.codigo}</td>
                  <td className="px-6 py-4 text-muted-foreground">{c.estudiantes}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${estadoStyles[c.estado]}`}>
                      {c.estado}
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
