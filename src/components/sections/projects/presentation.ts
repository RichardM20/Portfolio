import aza from "@/assets/sgs-aza.webp";
import portal from "@/assets/betterfly-portal.webp";
import selectedData from "@/lib/config/selected-projects.json";
import type { Project, Language } from "@/lib/types";
import { translations } from "@/lib/translations";

const selectedImages: Record<string, string> = { "SGS AZA": aza, "Clients portal": portal };
export const selectedProjects: Project[] = selectedData.map(project => ({ ...project, image: selectedImages[project.title] }));

export function projectImage(project: Project) {
  const image = project.image?.trim();
  if (!image) return "";
  if (/^(data:image\/|https?:\/\/|\/src\/|\/assets\/)/i.test(image)) return image;
  const type = image.startsWith("/9j/") ? "jpeg" : image.startsWith("UklGR") ? "webp" : "png";
  return `data:image/${type};base64,${image}`;
}

export function projectTitle(project: Project, language: Language) {
  return project.title === "Clients portal" ? translations[language].projects.portal : project.title;
}

export function projectSummary(project: Project, language: Language) {
  const copy = translations[language].projects;
  if (project.title === "SGS AZA") return copy.azaSummary;
  if (project.title === "Clients portal") return copy.portalSummary;
  return project.description?.[language] || project.description?.es;
}

export function projectDate(project: Project, language: Language) {
  const date = new Date(project.date);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(language, { month: "short", year: "numeric", timeZone: "UTC" }).format(date);
}

export function externalLink(value?: string) {
  return /^https?:\/\//i.test(value?.trim() || "") ? value?.trim() : undefined;
}
