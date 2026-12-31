import { useState, type CSSProperties } from "react";
import {
  ArrowDown,
  ChevronDown,
  CheckCircle2,
  Code2,
  Layers,
  Smartphone,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { experiences, type Experience } from "@/lib/config/experience";
import { reveal } from "@/lib/reveal";

const icons = { web: Code2, mobile: Smartphone, fullstack: Layers };
const initialSteps = 4;

interface ExperienceSectionProps {
  years?: number;
  onShowRelated: (experience: Experience) => void;
}

export function ExperienceSection({
  years,
  onShowRelated,
}: ExperienceSectionProps) {
  const { copy, language } = useLanguage();
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const steps = expanded ? experiences : experiences.slice(0, initialSteps);

  function toggle() {
    if (expanded && active >= initialSteps) setActive(0);
    setExpanded(!expanded);
  }

  return (
    <section
      id="experiencia"
      className="section-space section-soft"
      aria-labelledby="experience-title"
    >
      <div className="wrap">
        <div className="experience-head" ref={reveal} data-reveal>
          <div>
            {!!years && (
              <p className="experience-years">
                {years} {copy.experience.years}
              </p>
            )}
            <h2 id="experience-title" className="section-title">
              {copy.experience.title}
              <span>.</span>
            </h2>
          </div>
          <button
            className="button secondary"
            aria-expanded={expanded}
            aria-controls="experience-steps"
            onClick={toggle}
          >
            {expanded ? copy.experience.less : copy.experience.more}
            <ChevronDown size={18} aria-hidden="true" />
          </button>
        </div>
        <ol
          id="experience-steps"
          className="experience-steps"
          data-more={!expanded || undefined}
          style={{ gridTemplateRows: `repeat(${steps.length}, auto) 1fr` }}
        >
          {steps.map((step, index) => {
            const Icon = icons[step.kind];
            const text = step[language];
            const selected = index === active;
            return (
              <li key={step.id}>
                <button
                  className="experience-step"
                  ref={reveal}
                  data-reveal
                  aria-expanded={selected}
                  aria-controls={`experience-${step.id}`}
                  onClick={() => setActive(index)}
                >
                  <time className="experience-period">{text.period}</time>
                  <span className="experience-dot" data-current={step.current}>
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="experience-label">
                    <small>{step.company}</small>
                    <strong>{text.role}</strong>
                  </span>
                </button>
                <div
                  id={`experience-${step.id}`}
                  className="experience-detail panel"
                  ref={reveal}
                  data-reveal
                  hidden={!selected}
                  style={{ gridRow: `1 / span ${steps.length + 1}` }}
                >
                  <div className="case-meta" ref={reveal} data-reveal="part">
                    <span>{step.company}</span>
                    <time>{text.period}</time>
                  </div>
                  <h3 ref={reveal} data-reveal="part">
                    {text.role}
                  </h3>
                  <ul className="experience-highlights">
                    {text.highlights.map((item, order) => (
                      <li
                        key={item}
                        ref={reveal}
                        data-reveal="part"
                        style={{ "--order": order + 2 } as CSSProperties}
                      >
                        <CheckCircle2 size={18} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="tags" ref={reveal} data-reveal="part">
                    {step.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                  <a
                    className="case-link experience-related"
                    ref={reveal}
                    data-reveal="part"
                    href="#proyectos"
                    onClick={() => onShowRelated(step)}
                  >
                    {copy.experience.related}
                    <ArrowDown size={16} aria-hidden="true" />
                  </a>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
