import { useCallback, useEffect, useMemo, useState } from "react";
import type { Project } from "@/lib/types";
import type {
  AdminFilter,
  AdminSection,
  CvPatch,
  CvSummary,
  DraftProject,
} from "@/lib/types/admin";
import {
  deleteAdminProject,
  fetchAdminProjects,
  logoutAdmin,
  saveAdminCv,
  saveAdminProject,
  UnauthorizedError,
} from "@/services/admin";

const emptyCv: CvSummary = { es: "", en: "" };

export function useAdmin() {
  const [authState, setAuthState] = useState<"checking" | "guest" | "ready">(
    "checking",
  );
  const [section, setSection] = useState<AdminSection>("projects");
  const [email, setEmail] = useState("");
  const [projects, setProjects] = useState<Project[]>([]);
  const [cv, setCv] = useState<CvSummary>(emptyCv);
  const [filter, setFilter] = useState<AdminFilter>("all");
  const [status, setStatus] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);
  const [draft, setDraft] = useState<DraftProject | null>(null);
  const [saving, setSaving] = useState(false);

  const handleFailure = useCallback((err: unknown, fallback: string) => {
    if (err instanceof UnauthorizedError) {
      setAuthState("guest");
      setProjects([]);
      setDraft(null);
      return;
    }
    setStatus({
      type: "error",
      text: err instanceof Error ? err.message : fallback,
    });
  }, []);

  const syncProjects = useCallback(async () => {
    try {
      const data = await fetchAdminProjects();
      setProjects(data.projects);
      setCv(data.cv || emptyCv);
      setEmail(data.email);
      setAuthState("ready");
    } catch (err) {
      setAuthState("ready");
      handleFailure(err, "Error cargando datos");
    }
  }, [handleFailure]);

  useEffect(() => {
    void Promise.resolve().then(syncProjects);
  }, [syncProjects]);

  const logout = useCallback(async () => {
    await logoutAdmin().catch(() => {});
    setAuthState("guest");
    setProjects([]);
    setCv(emptyCv);
    setDraft(null);
  }, []);

  const save = useCallback(
    async (nextDraft: DraftProject) => {
      setSaving(true);
      setStatus(null);
      try {
        await saveAdminProject(nextDraft);
        setDraft(null);
        setStatus({ type: "ok", text: "Proyecto guardado correctamente." });
        await syncProjects();
      } catch (err) {
        handleFailure(err, "Error guardando.");
      } finally {
        setSaving(false);
      }
    },
    [syncProjects, handleFailure],
  );

  const saveCv = useCallback(
    async (patch: CvPatch) => {
      setSaving(true);
      setStatus(null);
      try {
        const res = await saveAdminCv(patch);
        setCv(res.cv);
        setStatus({ type: "ok", text: "CV actualizado correctamente." });
        return true;
      } catch (err) {
        handleFailure(err, "Error actualizando CV.");
        return false;
      } finally {
        setSaving(false);
      }
    },
    [handleFailure],
  );

  const remove = useCallback(
    async (project: Project) => {
      if (!window.confirm(`¿Eliminar "${project.title}"?`)) return;
      setStatus(null);
      try {
        await deleteAdminProject(project.id);
        setProjects((prev) => prev.filter((p) => p.id !== project.id));
        setStatus({ type: "ok", text: `"${project.title}" eliminado.` });
      } catch (err) {
        handleFailure(err, "Error eliminando.");
      }
    },
    [handleFailure],
  );

  const openDraft = useCallback((next: DraftProject) => {
    setStatus(null);
    setDraft(next);
  }, []);

  const closeDraft = useCallback(() => {
    setStatus(null);
    setDraft(null);
  }, []);

  const visibleProjects = useMemo(() => {
    if (filter === "personal")
      return projects.filter((p) => p.to === "Personal");
    if (filter === "business")
      return projects.filter((p) => p.to !== "Personal");
    return projects;
  }, [projects, filter]);

  return {
    authState,
    section,
    setSection,
    email,
    projects,
    visibleProjects,
    cv,
    filter,
    setFilter,
    status,
    clearStatus: () => setStatus(null),
    showError: (text: string) => setStatus({ type: "error", text }),
    draft,
    openDraft,
    closeDraft,
    saving,
    syncProjects,
    save,
    saveCv,
    remove,
    logout,
  };
}
