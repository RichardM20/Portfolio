import { useLanguage } from "@/contexts/LanguageContext";
import { OpenSource } from "./components/OpenSource";
import { OffDuty } from "./components/OffDuty";
import { SkillsList } from "./components/SkillsList";

export function AboutSection() {
  const { copy } = useLanguage();
  return (
    <section id="perfil" className="section-space section-soft" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="about-copy">
          <p className="eyebrow">{copy.about.title}</p>
          <h2 className="section-title" id="about-title">{copy.about.lead}</h2>
          <p className="body-text">{copy.about.bio}</p>
          <OffDuty />
        </div>
        <SkillsList />
      </div>
      <div className="wrap"><OpenSource /></div>
    </section>
  );
}
