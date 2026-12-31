import { Code2, Pencil, Trash2 } from "lucide-react";
import { LoadingImage } from "@/components/common/LoadingImage";
import type { Project } from "@/lib/types";
import type { AdminFilter } from "@/lib/types/admin";

interface ProjectGridProps {
  projects: Project[];
  totalCount: number;
  filter: AdminFilter;
  onFilterChange: (filter: AdminFilter) => void;
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
}

export function ProjectGrid({
  projects,
  totalCount,
  filter,
  onFilterChange,
  onEdit,
  onDelete,
}: ProjectGridProps) {
  return (
    <>
      <div className="admin-toolbar">
        <div className="filters" role="group" aria-label="Filtrar proyectos">
          {(["all", "business", "personal"] as const).map((tab) => (
            <button
              key={tab}
              aria-pressed={filter === tab}
              onClick={() => onFilterChange(tab)}
            >
              {tab === "all"
                ? `Todos (${totalCount})`
                : tab === "business"
                  ? "Laborales"
                  : "Personales"}
            </button>
          ))}
        </div>
      </div>

      <div className="admin-grid">
        {projects.map((project) => (
          <article key={project.id} className="admin-card">
            <div className="admin-card-media">
              {project.image ? (
                <LoadingImage
                  key={project.image}
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />
              ) : (
                <Code2 size={42} className="admin-muted" />
              )}
              {project.featured && <span className="admin-badge">Visible</span>}
            </div>
            <div className="admin-card-body">
              <div className="case-meta">
                <span>{project.to}</span>
                <time dateTime={project.date}>{project.date}</time>
              </div>
              <h2>{project.title}</h2>
              <p className="admin-card-desc">
                {project.description?.es || project.description?.en}
              </p>
              <div className="admin-card-actions">
                <button className="case-link" onClick={() => onEdit(project)}>
                  <Pencil size={15} /> Editar
                </button>
                <button
                  className="case-link admin-danger"
                  onClick={() => onDelete(project)}
                >
                  <Trash2 size={15} /> Eliminar
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
