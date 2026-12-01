import { ArrowUp, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { contactEmail } from "@/lib/config/personal";
import type { PersonalInfo, SocialLinks } from "@/lib/types";

export function Footer({ profile, links }: { profile: PersonalInfo | null; links: SocialLinks | null }) {
  const { copy } = useLanguage();
  return (
    <footer id="contacto" className="contact section-space">
      <div className="wrap">
        <div className="contact-grid">
          <div><p className="role-kicker"><span aria-hidden="true"/>{copy.nav.contact}</p><h2>{copy.contact.title}</h2></div>
          <div><p className="contact-lead">{copy.contact.lead}</p>
            <a className="email-link" href={`mailto:${contactEmail}`}><Mail size={19}/>{contactEmail}</a>
            <div className="socials">
              <a href={links?.github || "https://github.com/RichardM20"} target="_blank" rel="noreferrer"><Github/>GitHub</a>
              <a href={links?.linkedin || "https://www.linkedin.com/in/rickdeveloper/"} target="_blank" rel="noreferrer"><Linkedin/>LinkedIn</a>
              {links?.whatsapp && <a href={links.whatsapp} target="_blank" rel="noreferrer"><MessageCircle/>WhatsApp</a>}
            </div>
          </div>
        </div>
        <div className="colophon"><span>© {new Date().getFullYear()} {profile?.name || "Richard Morales"}</span>
          <a href="#inicio">{copy.contact.back} <ArrowUp size={15}/></a>
        </div>
      </div>
    </footer>
  );
}
