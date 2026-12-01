import { useEffect, useRef } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Project } from "@/lib/types";
import { externalLink, projectDate, projectImage, projectSummary, projectTitle } from "../presentation";

export function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const { copy, language } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const image = projectImage(project);
  const demo = externalLink(project.demo);
  const github = externalLink(project.github);

  useEffect(() => {
    const node = dialog.current;
    const previous = document.body.style.overflow;
    node?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      node?.close();
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <dialog ref={dialog} className="case-dialog" aria-labelledby="case-title" onCancel={onClose}
      onClick={event => { if (event.target === dialog.current) onClose(); }}>
      <div className="dialog-inner">
        <div className="dialog-top"><span>{project.to} · {projectDate(project, language)}</span>
          <button autoFocus className="icon-control" aria-label={copy.projects.close} onClick={onClose}><X size={18}/></button>
        </div>
        <h2 id="case-title">{projectTitle(project, language)}</h2>
        <p className="body-text">{projectSummary(project, language)}</p>
        {image && <img className="detail-image" src={image} alt={projectTitle(project, language)}/>}
        {!!project.details?.length && <>
          <h3>{copy.projects.details}</h3>
          <ul className="contributions">{project.details.map((item, index) => <li key={index}>{item[language] || item.es}</li>)}</ul>
        </>}
        {!!project.tech?.length && <><h3>{copy.projects.tech}</h3><ul className="tags">{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul></>}
        {(demo || github) && <div className="actions">
          {demo && <a className="button primary" href={demo} target="_blank" rel="noreferrer"><ExternalLink size={16}/>{copy.projects.demo}</a>}
          {github && <a className="button secondary" href={github} target="_blank" rel="noreferrer"><Github size={16}/>{copy.projects.code}</a>}
        </div>}
      </div>
    </dialog>
  );
}
