import selectedData from "@/lib/config/selected-projects.json";
import type { Project, Language } from "@/lib/types";
import { translations } from "@/lib/translations";

export const selectedProjects: Project[] = selectedData;

export function projectTitle(project: Project, language: Language) {
  return project.title === "Clients portal" ? translations[language].projects.portal : project.title;
}

export function projectSummary(project: Project, language: Language) {
  const copy = translations[language].projects;
  if (project.title === "SGS AZA") return copy.azaSummary;
  if (project.title === "Clients portal") return copy.portalSummary;
  return project.description?.[language] || project.description?.es;
}

export function projectHighlights(project: Project) {
  if (project.title === "SGS AZA") return ["Flutter", "Riverpod", "AWS Lambda"];
  return project.tech?.slice(0, 3) ?? [];
}

export function projectDate(project: Project, language: Language) {
  const date = new Date(project.date);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(language, { month: "short", year: "numeric", timeZone: "UTC" }).format(date);
}

export function externalLink(value?: string) {
  return /^https?:\/\//i.test(value?.trim() || "") ? value?.trim() : undefined;
}
