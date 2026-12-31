import { useLanguage } from "@/contexts/LanguageContext";
import { reveal } from "@/lib/reveal";
import { OffDuty } from "./components/OffDuty";
import { SkillsList } from "./components/SkillsList";

export function AboutSection() {
  const { copy } = useLanguage();
  return (
    <section
      id="perfil"
      className="section-space section-soft"
      aria-labelledby="about-title"
    >
      <div className="wrap about-grid">
        <div className="about-copy">
          <div className="about-intro" ref={reveal} data-reveal>
            <p className="eyebrow">{copy.about.title}</p>
            <h2 className="section-title" id="about-title">
              {copy.about.lead}
            </h2>
            <p className="body-text">{copy.about.bio}</p>
          </div>
          <OffDuty />
        </div>
        <SkillsList />
      </div>
    </section>
  );
}
