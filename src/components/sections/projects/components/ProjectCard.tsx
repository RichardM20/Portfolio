import type { CSSProperties } from "react";
import { BookOpen } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Project } from "@/lib/types";
import {
  projectDate,
  projectHighlights,
  projectSummary,
  projectTitle,
} from "../presentation";
import { ProjectImage } from "./ProjectImage";

interface ProjectCardProps {
  project: Project;
  index: number;
  offset: number;
  related?: boolean;
  onOpen: () => void;
}

export function ProjectCard({
  project,
  index,
  offset,
  related,
  onOpen,
}: ProjectCardProps) {
  const { copy, language } = useLanguage();
  const title = projectTitle(project, language);
  return (
    <li
      className="case-slot"
      data-related={related || undefined}
      style={{ "--index": index, "--offset": offset } as CSSProperties}
    >
      <article className="case-card">
        <div className="case-visual">
          <ProjectImage src={project.image} alt="" />
        </div>
        <div className="case-copy">
          <div className="case-meta">
            <span className="case-client">{project.to}</span>
            <time dateTime={project.date}>
              {projectDate(project, language)}
            </time>
          </div>
          <h3>
            <button
              aria-label={`${copy.projects.case} · ${title}`}
              onClick={onOpen}
            >
              {title}
            </button>
          </h3>
          <p>{projectSummary(project, language)}</p>
          <ul className="tags">
            {projectHighlights(project).map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <div className="case-foot" aria-hidden="true">
            <span>{copy.projects.case}</span>
            <BookOpen size={18} />
          </div>
        </div>
      </article>
    </li>
  );
}
