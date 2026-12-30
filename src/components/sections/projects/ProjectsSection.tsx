import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useProjects } from "@/hooks/useProjects";
import { ProjectCard } from "./components/ProjectCard";
import { ProjectDetail } from "./components/ProjectDetail";
import { useRail } from "./components/useRail";
import { selectedProjects } from "./presentation";

const filters = ["selected", "business", "personal"] as const;
type Filter = typeof filters[number];

export function ProjectsSection() {
  const { copy } = useLanguage();
  const { projects: catalog, loadProjects, isLoading, error } = useProjects();
  const [filter, setFilter] = useState<Filter>("selected");
  const [active, setActive] = useState<number | null>(null);
  const { setRail, edges, scroll } = useRail();
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        loadProjects();
      }
    }, { rootMargin: "160px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [loadProjects]);

  const projects = useMemo(() => {
    if (filter === "selected") {
      return selectedProjects.map(snapshot =>
        catalog.find(item => item.title === snapshot.title && item.to === snapshot.to) || snapshot
      );
    }
    return catalog.filter(item => item.featured && item.title !== "Portafolio Web" &&
      (filter === "personal" ? item.to === "Personal" : item.to !== "Personal"))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [catalog, filter]);

  return (
    <section ref={section} className="projects section-space" id="proyectos" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="projects-title" className="section-title">{copy.projects.title}<span>.</span></h2>
          <div className="case-controls">
            <div className="filters" role="group" aria-labelledby="projects-title">
              {filters.map(item => <button key={item} aria-pressed={item === filter} onClick={() => setFilter(item)}>{copy.projects[item]}</button>)}
            </div>
            {(edges.previous || edges.next) && <div className="case-arrows">
              <button className="icon-control" aria-label={copy.projects.previous} disabled={!edges.previous} onClick={() => scroll(-1)}><ChevronLeft size={20}/></button>
              <button className="icon-control" aria-label={copy.projects.next} disabled={!edges.next} onClick={() => scroll(1)}><ChevronRight size={20}/></button>
            </div>}
          </div>
        </div>
        {projects.length > 0 ? <ul className="case-rail" key={filter} ref={setRail} data-few={projects.length < 4 || undefined}>
          {projects.map((project, index) => <ProjectCard key={project.id} project={project} onOpen={() => setActive(index)}/>)}
        </ul> : <div className="catalog-message" role="status">
          {error ? <>{copy.projects.error} <button className="case-link" onClick={loadProjects}>{copy.projects.retry}</button></> :
            isLoading ? copy.projects.loading : copy.projects.empty}
        </div>}
      </div>
      {active !== null && projects[active] &&
        <ProjectDetail projects={projects} index={active} onNavigate={setActive} onClose={() => setActive(null)}/>}
    </section>
  );
}
