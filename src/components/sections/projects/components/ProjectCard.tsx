import { BookOpen, Code2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Project } from "@/lib/types";
import { projectDate, projectHighlights, projectSummary, projectTitle } from "../presentation";

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { copy, language } = useLanguage();
  const title = projectTitle(project, language);
  return (
    <li className="case-card">
      <div className="case-visual">
        {project.image ? <img alt="" src={project.image} loading="lazy" decoding="async"/> : <Code2 size={40} aria-hidden="true"/>}
      </div>
      <div className="case-copy">
        <div className="case-meta">
          <span className="case-client">{project.to}</span>
          <time dateTime={project.date}>{projectDate(project, language)}</time>
        </div>
        <h3><button aria-label={`${copy.projects.case} · ${title}`} onClick={onOpen}>{title}</button></h3>
        <p>{projectSummary(project, language)}</p>
        <ul className="tags">{projectHighlights(project).map(tech => <li key={tech}>{tech}</li>)}</ul>
        <div className="case-foot" aria-hidden="true"><span>{copy.projects.case}</span><BookOpen size={18}/></div>
      </div>
    </li>
  );
}
