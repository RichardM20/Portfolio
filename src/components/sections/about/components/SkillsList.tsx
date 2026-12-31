import { Code2, Server, Smartphone, Wrench } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { skillGroups } from "@/lib/config/skills";
import { reveal } from "@/lib/reveal";

const icons = {
  mobile: Smartphone,
  web: Code2,
  backend: Server,
  tools: Wrench,
};

export function SkillsList() {
  const { copy } = useLanguage();
  return (
    <div>
      <h3 className="skills-title" ref={reveal} data-reveal>
        {copy.about.stack}
      </h3>
      <ul className="skill-steps">
        {skillGroups.map(({ key, tools }) => {
          const Icon = icons[key];
          return (
            <li key={key} className="panel skill-step" ref={reveal} data-reveal>
              <span className="skill-dot" aria-hidden="true">
                <Icon size={18} />
              </span>
              <div>
                <h4>{copy.about[key]}</h4>
                <ul className="tags">
                  {tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
