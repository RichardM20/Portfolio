import { useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useProjects } from "@/hooks/useProjects";
import type { Experience } from "@/lib/config/experience";
import { reveal } from "@/lib/reveal";
import { ProjectCard } from "./components/ProjectCard";
import { ProjectDetail } from "./components/ProjectDetail";
import { useCaseExpansion } from "./components/useCaseExpansion";

const filters = ["business", "personal"] as const;
type Filter = (typeof filters)[number];

interface ProjectsSectionProps {
  related: Experience | null;
  onClearRelated: () => void;
}

export function ProjectsSection({
  related,
  onClearRelated,
}: ProjectsSectionProps) {
  const { copy, language } = useLanguage();
  const { projects: catalog, loadProjects, isLoading, error } = useProjects();
  const [filter, setFilter] = useState<Filter>("business");
  if (related && filter !== "business") setFilter("business");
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

  useEffect(() => {
    const node = deck.current;
    const slot = node?.firstElementChild;
    const index = projects.findIndex((item) =>
      related?.projectIds.includes(item.id),
    );
    if (!node || !slot || index < 0) return;
    const step =
      parseFloat(getComputedStyle(node).getPropertyValue("--step")) * 16;
    node.scrollTo({
      left: index * (slot.clientWidth - step),
      behavior: "smooth",
    });
  }, [deck, projects, related]);

  useEffect(() => {
    if (!related) return;
    function dismiss(event: MouseEvent) {
      if (!(event.target as Element).closest(".experience-related"))
        onClearRelated();
    }
    document.addEventListener("click", dismiss);
    return () => document.removeEventListener("click", dismiss);
  }, [related, onClearRelated]);

  function show(next: Filter) {
    onClearRelated();
    setFilter(next);
  }

  return (
    <section
      ref={section}
      className="projects section-space"
      id="proyectos"
      aria-labelledby="projects-title"
    >
      <div className="wrap">
        <div className="section-head" ref={reveal} data-reveal>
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
                onClick={() => show(item)}
              >
                {copy.projects[item]}
              </button>
            ))}
          </div>
        </div>
        {related && (
          <p className="related-note" role="status">
            <span>
              {copy.projects.related} <strong>{related.company}</strong> ·{" "}
              {related[language].period}
            </span>
            <button
              className="icon-control"
              aria-label={copy.projects.clearRelated}
              onClick={onClearRelated}
            >
              <X size={14} aria-hidden="true" />
            </button>
          </p>
        )}
        <div ref={reveal} data-reveal="deck">
          {projects.length > 0 ? (
            <ul
              className="case-deck"
              key={filter}
              ref={deck}
              data-few={projects.length < 4 || undefined}
              data-highlight={!!related || undefined}
            >
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  related={related?.projectIds.includes(project.id)}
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
