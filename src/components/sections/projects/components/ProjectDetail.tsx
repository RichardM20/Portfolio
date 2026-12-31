import type { MouseEvent } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  X,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useModalDialog } from "@/hooks/useModalDialog";
import type { Project } from "@/lib/types";
import {
  externalLink,
  projectDate,
  projectSummary,
  projectTitle,
} from "../presentation";
import { ProjectImage } from "./ProjectImage";

interface ProjectDetailProps {
  projects: Project[];
  index: number;
  onNavigate: (index: number) => void;
  onClose: () => void;
}

const twoDigits = (value: number) => String(value).padStart(2, "0");

export function ProjectDetail({
  projects,
  index,
  onNavigate,
  onClose,
}: ProjectDetailProps) {
  const { copy, language } = useLanguage();
  const dialog = useModalDialog(onClose);
  const project = projects[index];
  const title = projectTitle(project, language);
  const date = projectDate(project, language);
  const demo = externalLink(project.demo);
  const github = externalLink(project.github);

  const navigate = (step: 1 | -1) => (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.closest("dialog")?.scrollTo(0, 0);
    onNavigate((index + step + projects.length) % projects.length);
  };

  return (
    <dialog
      {...dialog}
      className="case-dialog case-detail"
      aria-labelledby="case-title"
    >
      <div className="detail-close">
        <button
          className="icon-control"
          aria-label={copy.projects.close}
          onClick={onClose}
        >
          <X size={18} />
        </button>
      </div>
      <div className="detail-banner" key={project.id}>
        <ProjectImage src={project.image} alt={title} />
      </div>
      <div className="dialog-inner detail-body">
        <div className="case-meta">
          <span className="case-client">
            {[project.to, date].filter(Boolean).join(" · ")}
          </span>
          <span className="detail-counter" aria-live="polite">
            {twoDigits(index + 1)} / {twoDigits(projects.length)}
          </span>
        </div>
        <h2 id="case-title">{title}</h2>
        <p className="body-text">{projectSummary(project, language)}</p>
        {!!project.tech?.length && (
          <ul className="tags" aria-label={copy.projects.tech}>
            {project.tech.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        )}
        {!!project.details?.length && (
          <div className="detail-box">
            <h3>{copy.projects.details}</h3>
            <ul className="contributions">
              {project.details.map((item, position) => (
                <li key={position}>{item[language] || item.es}</li>
              ))}
            </ul>
          </div>
        )}
        {(demo || github) && (
          <div className="actions">
            {demo && (
              <a
                className="button primary"
                href={demo}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={16} />
                {copy.projects.demo}
              </a>
            )}
            {github && (
              <a
                className="button secondary"
                href={github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} />
                {copy.projects.code}
              </a>
            )}
          </div>
        )}
        {projects.length > 1 && (
          <div className="detail-nav">
            <button onClick={navigate(-1)}>
              <ChevronLeft size={18} />
              {copy.projects.previous}
            </button>
            <button onClick={navigate(1)}>
              {copy.projects.next}
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
