import { ArrowDown, Download } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { mainSkills } from "@/lib/config/skills";
import { reveal } from "@/lib/reveal";
import type { PersonalInfo, SocialLinks } from "@/lib/types";
import cvEnglish from "@/assets/cv-en.pdf";
import cvSpanish from "@/assets/cv-es.pdf";
import { HeroSocials } from "./components/HeroSocials";
import { ProfileImage } from "./components/ProfileImage";
import { useCvLink } from "./components/useCvLink";

export function HeroSection({
  profile,
  links,
}: {
  profile?: PersonalInfo;
  links?: SocialLinks;
}) {
  const { copy, language } = useLanguage();
  const name = profile?.name || "Richard Morales";
  const [first, ...rest] = name.trim().split(/\s+/);
  const cv = useCvLink(
    language === "es" ? profile?.cvUrl : profile?.cvEnUrl,
    language === "es" ? cvSpanish : cvEnglish,
  );
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-role" ref={reveal} data-reveal="exit">
            {copy.hero.role}
          </p>
          <h1 id="hero-name" ref={reveal} data-reveal="exit">
            {first}
            <br />
            {rest.join(" ")}
            <span>.</span>
          </h1>
          <p className="hero-focus" ref={reveal} data-reveal="exit">
            {copy.hero.focus}
          </p>
          <p className="hero-description" ref={reveal} data-reveal="exit">
            {copy.hero.description}
          </p>
          <ul className="tags" ref={reveal} data-reveal="exit">
            {mainSkills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <div className="actions" ref={reveal} data-reveal="exit">
            <a className="button primary" href="#proyectos">
              {copy.hero.projects}
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a
              className="button secondary"
              {...cv}
              download={`Richard_Morales_CV_${language.toUpperCase()}.pdf`}
            >
              <Download size={18} aria-hidden="true" />
              {copy.hero.downloadCV}
            </a>
          </div>
        </div>
        <div className="hero-visual" ref={reveal} data-reveal="exit">
          <ProfileImage name={name} image={profile?.profileImage} />
          <HeroSocials links={links} />
        </div>
      </div>
    </section>
  );
}
