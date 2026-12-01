import { Download, Mail, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { contactEmail } from "@/lib/config/personal";
import type { PersonalInfo } from "@/lib/types";
import cvEnglish from "@/assets/Canvas en_CV.pdf";
import cvSpanish from "@/assets/Canvas es_CV.pdf";
import { ProfileImage } from "./components/ProfileHero";

function useCvLink(value: string | undefined, backup: string) {
  const [file, setFile] = useState<{ source: string; url: string } | null>(null);
  const source = value?.trim();
  useEffect(() => {
    if (!source) return;
    const encoded = source.replace(/^data:application\/pdf;base64,/i, "");
    if (!encoded.startsWith("JVBER")) return;
    try {
      const bytes = Uint8Array.from(atob(encoded), char => char.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      setFile({ source, url });
      return () => URL.revokeObjectURL(url);
    } catch {
      // The bundled CV remains available if an upload is incomplete.
    }
  }, [source]);
  if (source && /^https?:\/\//i.test(source)) return source;
  return file && file.source === source ? file.url : backup;
}

export function HeroSection({ profile }: { profile: PersonalInfo | null }) {
  const { copy, language } = useLanguage();
  const name = profile?.name || "Richard Morales";
  const [first, ...rest] = name.trim().split(/\s+/);
  const cv = useCvLink(language === "es" ? profile?.cvUrl : profile?.cvEnUrl, language === "es" ? cvSpanish : cvEnglish);
  return (
    <section className="intro" aria-labelledby="intro-name">
      <div className="wrap intro-grid">
        <div className="intro-copy">
          <div className="intro-meta">
            <p className="role-kicker"><span aria-hidden="true"/>{copy.hero.role}</p>
            <span className="mobile-location"><MapPin size={14} aria-hidden="true"/>{copy.hero.location}</span>
          </div>
          <h1 id="intro-name">{first}<br/>{rest.join(" ")}<span className="name-period">.</span></h1>
          <p className="intro-specialty">{copy.hero.focus}</p>
          <p className="intro-description">{copy.hero.description}</p>
          <div className="actions">
            <a className="button primary" href="#proyectos">{copy.hero.projects}</a>
            <a className="button secondary" href={cv} download={`Richard_Morales_CV_${language.toUpperCase()}.pdf`}><Download size={16}/>{copy.hero.downloadCV}</a>
            <a className="icon-control contact-shortcut" href={`mailto:${contactEmail}`} aria-label={copy.contact.email} title={copy.contact.email}><Mail size={18}/></a>
          </div>
        </div>
        <ProfileImage name={name} image={profile?.profileImage}/>
      </div>
    </section>
  );
}
