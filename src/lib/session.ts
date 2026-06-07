export type Role = "estudiante" | "docente" | "administrador";

export interface SessionUser {
  role: Role;
  name: string;
  email: string;
}

const KEY = "educloud_session";

export function setSession(u: SessionUser) {
  if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(u));
}

export function getSession(): SessionUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as SessionUser) : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  if (typeof window !== "undefined") localStorage.removeItem(KEY);
}

export const DEMO_NAMES: Record<Role, string> = {
  estudiante: "Carlos Andrés Pérez",
  docente: "María Fernanda López",
  administrador: "Alejandro Barajas",
};
