import { useCallback, useEffect, useMemo, useState } from "react";
import type { Project } from "@/lib/types";
import type { AdminFilter, DraftProject } from "@/lib/types/admin";
import {
  deleteAdminProject,
  fetchAdminProjects,
  logoutAdmin,
  saveAdminProject,
  UnauthorizedError,
} from "@/services/admin";

export function useAdmin() {
  const [authState, setAuthState] = useState<"checking" | "guest" | "ready">("checking");
  const [email, setEmail] = useState("");
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<AdminFilter>("all");
  const [status, setStatus] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const [draft, setDraft] = useState<DraftProject | null>(null);
  const [saving, setSaving] = useState(false);

  const syncProjects = useCallback(async () => {
    setAuthState("checking");
    try {
      const data = await fetchAdminProjects();
      setProjects(data.projects);
      setEmail(data.email);
      setAuthState("ready");
    } catch (err) {
      if (err instanceof UnauthorizedError) {
        setAuthState("guest");
        setProjects([]);
      } else {
        setAuthState("ready");
        setStatus({ type: "error", text: err instanceof Error ? err.message : "Error cargando proyectos" });
      }
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchAdminProjects()
      .then(data => {
        if (!active) return;
        setProjects(data.projects);
        setEmail(data.email);
        setAuthState("ready");
      })
      .catch(err => {
        if (!active) return;
        if (err instanceof UnauthorizedError) setAuthState("guest");
        else {
          setAuthState("ready");
          setStatus({ type: "error", text: err instanceof Error ? err.message : "Error cargando proyectos" });
        }
      });
    return () => { active = false; };
  }, []);

  const logout = useCallback(async () => {
    await logoutAdmin().catch(() => {});
    setAuthState("guest");
    setProjects([]);
    setDraft(null);
  }, []);

  const save = useCallback(async (nextDraft: DraftProject) => {
    setSaving(true);
    setStatus(null);
    try {
      await saveAdminProject(nextDraft);
      setDraft(null);
      setStatus({ type: "ok", text: "Proyecto guardado correctamente." });
      await syncProjects();
    } catch (err) {
      if (err instanceof UnauthorizedError) setAuthState("guest");
      else setStatus({ type: "error", text: err instanceof Error ? err.message : "Error guardando." });
    } finally {
      setSaving(false);
    }
  }, [syncProjects]);

  const remove = useCallback(async (project: Project) => {
    if (!window.confirm(`¿Eliminar "${project.title}"?`)) return;
    setStatus(null);
    try {
      await deleteAdminProject(project.id);
      setProjects(prev => prev.filter(p => p.id !== project.id));
      setStatus({ type: "ok", text: `"${project.title}" eliminado.` });
    } catch (err) {
      if (err instanceof UnauthorizedError) setAuthState("guest");
      else setStatus({ type: "error", text: err instanceof Error ? err.message : "Error eliminando." });
    }
  }, []);

  const visibleProjects = useMemo(() => {
    if (filter === "personal") return projects.filter(p => p.to === "Personal");
    if (filter === "business") return projects.filter(p => p.to !== "Personal");
    return projects;
  }, [projects, filter]);

  return {
    authState,
    email,
    projects,
    visibleProjects,
    filter,
    setFilter,
    status,
    clearStatus: () => setStatus(null),
    showError: (text: string) => setStatus({ type: "error", text }),
    draft,
    setDraft,
    saving,
    syncProjects,
    save,
    remove,
    logout,
  };
}
