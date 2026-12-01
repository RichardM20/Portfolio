import { BookOpen, Code2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Project } from "@/lib/types";
import { projectDate, projectImage, projectSummary, projectTitle } from "../presentation";

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  const { copy, language } = useLanguage();
  const title = projectTitle(project, language);
  const image = projectImage(project);
  const tags = project.title === "SGS AZA" ? ["Flutter", "Riverpod", "AWS Lambda"] : project.tech?.slice(0, 3);
  return (
    <article className="case-card">
      <button className="case-visual" data-client={project.to} onClick={() => onOpen(project)} aria-label={`${copy.projects.case} · ${title}`}>
        {image ? <img alt="" src={image} loading="lazy" decoding="async" /> : <Code2 size={64}/>}
      </button>
      <div className="case-copy">
        <div className="case-meta"><span>{project.to}</span><time dateTime={project.date}>{projectDate(project, language)}</time></div>
        <h3><button onClick={() => onOpen(project)}>{title}</button></h3>
        <p>{projectSummary(project, language)}</p>
        <ul className="tags">{tags?.map(tech => <li key={tech}>{tech}</li>)}</ul>
        <button className="case-link" onClick={() => onOpen(project)}><BookOpen size={16}/>{copy.projects.case}</button>
      </div>
    </article>
  );
}
