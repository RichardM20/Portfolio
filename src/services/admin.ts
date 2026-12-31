import type { Project } from "@/lib/types";
import type { CvPatch, CvSummary, DraftProject } from "@/lib/types/admin";

const API_URL = "/.netlify/functions/admin-api";

export class UnauthorizedError extends Error {}

async function request<T>(init?: RequestInit): Promise<T> {
  const res = await fetch(API_URL, { credentials: "same-origin", ...init });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401)
    throw new UnauthorizedError(data.error || "Sesión expirada");
  if (!res.ok) throw new Error(data.error || "Error de servidor");
  return data as T;
}

export function fetchAdminProjects() {
  return request<{ projects: Project[]; cv: CvSummary; email: string }>();
}

export function saveAdminCv(cv: CvPatch) {
  return request<{ cv: CvSummary }>({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "save_cv", cv }),
  });
}

export function loginAdmin(email: string, password: string) {
  return request<{ email: string }>({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "login", email, password }),
  });
}

export function logoutAdmin() {
  return request<{ ok: boolean }>({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "logout" }),
  });
}

export function saveAdminProject(draft: DraftProject) {
  const to = draft.kind === "personal" ? "Personal" : draft.company.trim();
  const payload = {
    id: draft.id || undefined,
    title: draft.title.trim(),
    to,
    date: draft.date,
    featured: draft.featured,
    description: draft.description,
    details: draft.details.filter((d) => d.es.trim() || d.en.trim()),
    tech: draft.techInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    github: draft.github.trim(),
    demo: draft.demo.trim(),
    image: draft.image.trim(),
  };
  return request<{ project: Project }>({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "save", project: payload }),
  });
}

export function deleteAdminProject(id: string) {
  return request<{ ok: boolean; id: string }>({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "delete", id }),
  });
}
