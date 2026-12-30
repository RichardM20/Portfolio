import { useLanguage } from "@/contexts/LanguageContext";
import { SkillsList } from "./components/SkillsList";

export function AboutSection({ experience }: { experience?: number }) {
  const { copy } = useLanguage();
  return (
    <section id="perfil" className="section-space section-soft" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="about-copy">
          <p className="eyebrow">{copy.about.title}</p>
          <h2 className="section-title" id="about-title">{copy.about.lead}</h2>
          <p className="body-text">{copy.about.bio}</p>
          {!!experience && (
            <p className="panel about-stat">
              <strong>{experience}</strong> <span>{copy.about.experience}</span>
            </p>
          )}
        </div>
        <SkillsList />
      </div>
    </section>
  );
}
