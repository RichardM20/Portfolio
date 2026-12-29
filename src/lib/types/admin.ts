import type { ProjectDescription } from "./index";

export type ProjectKind = "business" | "personal";
export type AdminFilter = "all" | "business" | "personal";

export interface DraftProject {
  id: string;
  kind: ProjectKind;
  company: string;
  title: string;
  date: string;
  featured: boolean;
  description: ProjectDescription;
  details: ProjectDescription[];
  techInput: string;
  github: string;
  demo: string;
  image: string;
}
