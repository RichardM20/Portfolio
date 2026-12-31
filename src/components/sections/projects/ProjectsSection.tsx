import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useProjects } from "@/hooks/useProjects";
import { ProjectCard } from "./components/ProjectCard";
import { ProjectDetail } from "./components/ProjectDetail";
import { useCaseExpansion } from "./components/useCaseExpansion";

const filters = ["business", "personal"] as const;
type Filter = (typeof filters)[number];

export function ProjectsSection() {
  const { copy } = useLanguage();
  const { projects: catalog, loadProjects, isLoading, error } = useProjects();
  const [filter, setFilter] = useState<Filter>("business");
  const { deck, active, open, close, navigate } = useCaseExpansion();
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          loadProjects();
        }
      },
      { rootMargin: "600px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [loadProjects]);

  const projects = useMemo(
    () =>
      catalog
        .filter(
          (item) =>
            item.featured &&
            item.title !== "Portafolio Web" &&
            (filter === "personal"
              ? item.to === "Personal"
              : item.to !== "Personal"),
        )
        .sort((a, b) => b.date.localeCompare(a.date)),
    [catalog, filter],
  );

  return (
    <section
      ref={section}
      className="projects section-space"
      id="proyectos"
      aria-labelledby="projects-title"
    >
      <div className="wrap">
        <div className="section-head">
          <h2 id="projects-title" className="section-title">
            {copy.projects.title}
            <span>.</span>
          </h2>
          <div
            className="filters"
            role="group"
            aria-labelledby="projects-title"
          >
            {filters.map((item) => (
              <button
                key={item}
                aria-pressed={item === filter}
                onClick={() => setFilter(item)}
              >
                {copy.projects[item]}
              </button>
            ))}
          </div>
        </div>
        {projects.length > 0 ? (
          <ul
            className="case-deck"
            key={filter}
            ref={deck}
            data-few={projects.length < 4 || undefined}
          >
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                offset={index - (projects.length - 1) / 2}
                onOpen={() => open(index)}
              />
            ))}
          </ul>
        ) : (
          <div className="catalog-message" role="status">
            {error ? (
              <>
                {copy.projects.error}{" "}
                <button className="case-link" onClick={loadProjects}>
                  {copy.projects.retry}
                </button>
              </>
            ) : isLoading ? (
              copy.projects.loading
            ) : (
              copy.projects.empty
            )}
          </div>
        )}
      </div>
      {active !== null && projects[active] && (
        <ProjectDetail
          projects={projects}
          index={active}
          onNavigate={navigate}
          onClose={close}
        />
      )}
    </section>
  );
}
