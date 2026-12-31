import { useState, type ChangeEvent, type FormEvent } from "react";
import { Check, Plus, Trash2, Upload, X } from "lucide-react";
import { useModalDialog } from "@/hooks/useModalDialog";
import { compressImageToWebp } from "@/lib/image";
import type { DraftProject, ProjectKind } from "@/lib/types/admin";

interface ProjectFormModalProps {
  initial: DraftProject;
  saving: boolean;
  error: string;
  onClose: () => void;
  onSubmit: (draft: DraftProject) => void;
  onError: (message: string) => void;
}

export function ProjectFormModal({
  initial,
  saving,
  error,
  onClose,
  onSubmit,
  onError,
}: ProjectFormModalProps) {
  const [draft, setDraft] = useState<DraftProject>(initial);
  const [processingImg, setProcessingImg] = useState(false);
  const dialog = useModalDialog(onClose);

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      onError("Selecciona un archivo de imagen válido.");
      e.target.value = "";
      return;
    }
    setProcessingImg(true);
    try {
      const encoded = await compressImageToWebp(file);
      setDraft((prev) => ({ ...prev, image: encoded }));
    } catch (err) {
      onError(
        err instanceof Error ? err.message : "Error procesando la imagen.",
      );
    } finally {
      setProcessingImg(false);
      e.target.value = "";
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const to = draft.kind === "personal" ? "Personal" : draft.company.trim();
    if (!draft.title.trim() || !to || !draft.date) {
      onError("Completa título, empresa/Personal y fecha.");
      return;
    }
    onSubmit(draft);
  };

  return (
    <dialog
      {...dialog}
      className="case-dialog"
      aria-labelledby="admin-modal-title"
    >
      <div className="dialog-inner">
        <div className="dialog-top">
          <span>{draft.id ? `Editando #${draft.id}` : "Nuevo proyecto"}</span>
          <button
            type="button"
            className="icon-control"
            aria-label="Cerrar"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <h2 id="admin-modal-title">
          {draft.id ? draft.title || "Editar proyecto" : "Crear proyecto"}
        </h2>

        <form onSubmit={handleSubmit} className="admin-form">
          <div className="admin-form-grid">
            <label className="admin-field">
              <span>Tipo</span>
              <select
                value={draft.kind}
                onChange={(e) =>
                  setDraft({ ...draft, kind: e.target.value as ProjectKind })
                }
                className="admin-input"
              >
                <option value="personal">Personal</option>
                <option value="business">Laboral / Empresa</option>
              </select>
            </label>

            {draft.kind === "business" && (
              <label className="admin-field">
                <span>Empresa / Cliente *</span>
                <input
                  value={draft.company}
                  onChange={(e) =>
                    setDraft({ ...draft, company: e.target.value })
                  }
                  placeholder="Ej: Betterfly"
                  required
                  className="admin-input"
                />
              </label>
            )}

            <label className="admin-field">
              <span>Título *</span>
              <input
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                required
                className="admin-input"
              />
            </label>

            <label className="admin-field">
              <span>Fecha *</span>
              <input
                type="date"
                value={draft.date}
                onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                required
                className="admin-input"
              />
            </label>
          </div>

          <label className="admin-check">
            <input
              type="checkbox"
              checked={draft.featured}
              onChange={(e) =>
                setDraft({ ...draft, featured: e.target.checked })
              }
            />
            <span>Visible en el portafolio público (featured)</span>
          </label>

          <div className="admin-form-grid">
            <label className="admin-field">
              <span>Descripción (ES)</span>
              <textarea
                rows={3}
                value={draft.description.es}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    description: { ...draft.description, es: e.target.value },
                  })
                }
                className="admin-input"
              />
            </label>
            <label className="admin-field">
              <span>Description (EN)</span>
              <textarea
                rows={3}
                value={draft.description.en}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    description: { ...draft.description, en: e.target.value },
                  })
                }
                className="admin-input"
              />
            </label>
          </div>

          <div className="admin-field">
            <span>Imagen (optimizada a WebP 960×640)</span>
            <div className="admin-upload-row">
              <label className="button secondary">
                <Upload size={15} />{" "}
                {processingImg ? "Optimizando..." : "Subir foto"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFile}
                  hidden
                />
              </label>
              <input
                value={draft.image.startsWith("data:") ? "" : draft.image}
                onChange={(e) => setDraft({ ...draft, image: e.target.value })}
                placeholder="...o pega una URL https://..."
                className="admin-input"
              />
              {draft.image && (
                <button
                  type="button"
                  onClick={() => setDraft({ ...draft, image: "" })}
                  className="case-link admin-danger"
                >
                  Quitar
                </button>
              )}
            </div>
            {draft.image && (
              <img
                src={draft.image}
                alt="Vista previa"
                className="admin-preview"
              />
            )}
          </div>

          <label className="admin-field">
            <span>Tecnologías (separadas por coma)</span>
            <input
              value={draft.techInput}
              onChange={(e) =>
                setDraft({ ...draft, techInput: e.target.value })
              }
              placeholder="React, TypeScript, Firebase, Flutter"
              className="admin-input"
            />
          </label>

          <div className="admin-form-grid">
            <label className="admin-field">
              <span>URL Demo</span>
              <input
                value={draft.demo}
                onChange={(e) => setDraft({ ...draft, demo: e.target.value })}
                placeholder="https://..."
                className="admin-input"
              />
            </label>
            <label className="admin-field">
              <span>URL GitHub</span>
              <input
                value={draft.github}
                onChange={(e) => setDraft({ ...draft, github: e.target.value })}
                placeholder="https://github.com/..."
                className="admin-input"
              />
            </label>
          </div>

          <div className="admin-field">
            <div className="admin-toolbar">
              <span>Detalles / Puntos clave (ES / EN)</span>
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    details: [...draft.details, { es: "", en: "" }],
                  })
                }
                className="case-link"
              >
                <Plus size={14} /> Agregar detalle
              </button>
            </div>
            {draft.details.map((item, idx) => (
              <div key={idx} className="admin-detail-row">
                <input
                  value={item.es}
                  onChange={(e) => {
                    const next = [...draft.details];
                    next[idx] = { ...next[idx], es: e.target.value };
                    setDraft({ ...draft, details: next });
                  }}
                  placeholder="Detalle en español"
                  className="admin-input"
                />
                <input
                  value={item.en}
                  onChange={(e) => {
                    const next = [...draft.details];
                    next[idx] = { ...next[idx], en: e.target.value };
                    setDraft({ ...draft, details: next });
                  }}
                  placeholder="Detail in English"
                  className="admin-input"
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      details: draft.details.filter((_, i) => i !== idx),
                    })
                  }
                  className="icon-control admin-danger"
                  aria-label="Eliminar detalle"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>

          {error && (
            <p className="admin-error" role="alert">
              {error}
            </p>
          )}

          <div className="admin-dialog-actions">
            <button
              type="button"
              onClick={onClose}
              className="button secondary"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving || processingImg}
              className="button primary"
            >
              <Check size={16} /> {saving ? "Guardando..." : "Guardar proyecto"}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
