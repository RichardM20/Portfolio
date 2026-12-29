import { useLanguage } from "@/contexts/LanguageContext";
import { SkillsSection } from "./skills/SkillsSection";

export function AboutSection({ experience }: { experience?: number }) {
  const { copy } = useLanguage();
  return (
    <section
      id="perfil"
      className="about section-space"
      aria-labelledby="about-title"
    >
      <div className="wrap">
        <h2 className="section-title" id="about-title">
          {copy.about.title}
          <span>.</span>
        </h2>
        <div className="about-grid">
          <div>
            <p className="about-lead">{copy.about.lead}</p>
            <p className="body-text">{copy.about.bio}</p>
            {experience && (
              <p className="experience">
                <strong>{experience}</strong> {copy.about.experience}
              </p>
            )}
          </div>
          <SkillsSection />
        </div>
      </div>
    </section>
  );
}
