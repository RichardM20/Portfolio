import { useState, type ChangeEvent } from "react";
import { Check, FileText, Trash2, Upload } from "lucide-react";
import type { CvPatch, CvSummary } from "@/lib/types/admin";

interface CvSectionProps {
  cv: CvSummary;
  saving: boolean;
  onSave: (patch: CvPatch) => Promise<boolean>;
  onError: (text: string) => void;
}

function readPdfAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const payload = result.replace(/^data:application\/pdf;base64,/i, "");
      if (!payload.startsWith("JVBER")) {
        reject(new Error("El archivo no parece ser un PDF válido."));
        return;
      }
      resolve(`data:application/pdf;base64,${payload}`);
    };
    reader.onerror = () => reject(new Error("No se pudo leer el archivo PDF."));
    reader.readAsDataURL(file);
  });
}

function statusLabel(value: string) {
  if (!value) return "Usando PDF local del repo";
  if (value === "pdf") return "PDF guardado en Firebase";
  return `URL externa: ${value}`;
}

export function CvSection({ cv, saving, onSave, onError }: CvSectionProps) {
  const [esPending, setEsPending] = useState<string | undefined>(undefined);
  const [enPending, setEnPending] = useState<string | undefined>(undefined);
  const [esName, setEsName] = useState("");
  const [enName, setEnName] = useState("");

  const handleFile = async (
    lang: "es" | "en",
    e: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      onError("Selecciona un archivo PDF.");
      return;
    }
    try {
      const encoded = await readPdfAsDataUrl(file);
      if (lang === "es") {
        setEsPending(encoded);
        setEsName(file.name);
      } else {
        setEnPending(encoded);
        setEnName(file.name);
      }
    } catch (err) {
      onError(err instanceof Error ? err.message : "PDF inválido.");
    }
  };

  const submitSingle = async (lang: "es" | "en") => {
    if (lang === "es" && esPending !== undefined) {
      const ok = await onSave({ cv_es: esPending });
      if (ok) {
        setEsPending(undefined);
        setEsName("");
      }
    }
    if (lang === "en" && enPending !== undefined) {
      const ok = await onSave({ cv: enPending });
      if (ok) {
        setEnPending(undefined);
        setEnName("");
      }
    }
  };

  const items = [
    {
      lang: "es" as const,
      title: "CV en Español",
      field: "profile/cv_es",
      current: cv.es,
      pending: esPending,
      fileName: esName,
      setPending: (v: string | undefined) => {
        setEsPending(v);
        if (v === undefined) setEsName("");
      },
    },
    {
      lang: "en" as const,
      title: "CV in English",
      field: "profile/cv",
      current: cv.en,
      pending: enPending,
      fileName: enName,
      setPending: (v: string | undefined) => {
        setEnPending(v);
        if (v === undefined) setEnName("");
      },
    },
  ];

  return (
    <div className="admin-grid">
      {items.map((item) => (
        <article key={item.lang} className="admin-card">
          <div className="admin-card-body">
            <div className="case-meta">
              <span>{item.field}</span>
              <FileText size={16} />
            </div>
            <h2>{item.title}</h2>
            <p className="admin-muted">
              {item.pending === ""
                ? "Se restaurará al PDF local al guardar"
                : item.fileName
                  ? `Listo para subir: ${item.fileName}`
                  : statusLabel(item.current)}
            </p>

            <div className="admin-upload-row">
              <label className="button secondary">
                <Upload size={15} /> Subir PDF
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => handleFile(item.lang, e)}
                  hidden
                />
              </label>
              <input
                value={
                  item.pending !== undefined &&
                  !item.pending.startsWith("data:")
                    ? item.pending
                    : ""
                }
                onChange={(e) => item.setPending(e.target.value)}
                placeholder="...o pega URL https://..."
                className="admin-input"
              />
            </div>

            <div className="admin-card-actions">
              {item.current && item.pending === undefined ? (
                <button
                  type="button"
                  onClick={() => item.setPending("")}
                  className="case-link admin-danger"
                >
                  <Trash2 size={15} /> Usar local
                </button>
              ) : (
                <span />
              )}
              <button
                type="button"
                disabled={saving || item.pending === undefined}
                onClick={() => submitSingle(item.lang)}
                className="button primary"
              >
                <Check size={15} /> {saving ? "Guardando..." : "Guardar"}
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
