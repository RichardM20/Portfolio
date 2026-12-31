import type { Project } from "@/lib/types";
import type { DraftProject } from "@/lib/types/admin";

export function emptyDraft(): DraftProject {
  return {
    id: "",
    kind: "personal",
    company: "",
    title: "",
    date: new Date().toISOString().slice(0, 10),
    featured: true,
    description: { es: "", en: "" },
    details: [{ es: "", en: "" }],
    techInput: "",
    github: "",
    demo: "",
    image: "",
  };
}

export function toDraft(project: Project): DraftProject {
  const isPersonal = project.to === "Personal";
  return {
    id: project.id,
    kind: isPersonal ? "personal" : "business",
    company: isPersonal ? "" : project.to,
    title: project.title,
    date: project.date || new Date().toISOString().slice(0, 10),
    featured: project.featured === true,
    description: {
      es: project.description?.es || "",
      en: project.description?.en || "",
    },
    details: project.details?.length
      ? project.details.map((d) => ({ es: d.es || "", en: d.en || "" }))
      : [{ es: "", en: "" }],
    techInput: (project.tech || []).join(", "),
    github: project.github || "",
    demo: project.demo || "",
    image: project.image || "",
  };
}
