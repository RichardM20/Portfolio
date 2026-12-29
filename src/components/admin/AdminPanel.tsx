import { useEffect } from "react";
import { ArrowLeft, LogOut, Plus, X } from "lucide-react";
import { useAdmin } from "@/hooks/useAdmin";
import { LoginForm } from "./components/LoginForm";
import { ProjectFormModal } from "./components/ProjectFormModal";
import { ProjectGrid } from "./components/ProjectGrid";
import { emptyDraft, toDraft } from "./draft";

export default function AdminPanel() {
  const admin = useAdmin();

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => { meta.remove(); };
  }, []);

  if (admin.authState === "checking") {
    return <div className="admin-center"><p className="admin-muted">Verificando sesión...</p></div>;
  }
  if (admin.authState === "guest") {
    return <LoginForm onSuccess={admin.syncProjects} />;
  }

  return (
    <div className="admin-shell">
      <header className="site-header">
        <div className="wrap admin-header-inner">
          <div className="admin-brand">
            <a href="/" className="icon-control" aria-label="Volver al portafolio" title="Volver al portafolio">
              <ArrowLeft size={18} />
            </a>
            <div>
              <h1>Admin · Proyectos</h1>
              {admin.email && <p className="admin-muted">{admin.email}</p>}
            </div>
          </div>
          <div className="admin-header-actions">
            <button onClick={() => admin.setDraft(emptyDraft())} className="button primary">
              <Plus size={16} /> Nuevo proyecto
            </button>
            <button onClick={admin.logout} className="button secondary">
              <LogOut size={15} /> Salir
            </button>
          </div>
        </div>
      </header>

      <main className="wrap admin-main">
        {admin.status && (
          <div className={`admin-banner ${admin.status.type}`} role="status">
            <span>{admin.status.text}</span>
            <button onClick={admin.clearStatus} aria-label="Cerrar aviso"><X size={16} /></button>
          </div>
        )}

        <ProjectGrid
          projects={admin.visibleProjects}
          totalCount={admin.projects.length}
          filter={admin.filter}
          onFilterChange={admin.setFilter}
          onEdit={project => admin.setDraft(toDraft(project))}
          onDelete={admin.remove}
        />
      </main>

      {admin.draft && (
        <ProjectFormModal
          key={admin.draft.id || "new"}
          initial={admin.draft}
          saving={admin.saving}
          onClose={() => admin.setDraft(null)}
          onSubmit={admin.save}
          onError={admin.showError}
        />
      )}
    </div>
  );
}
