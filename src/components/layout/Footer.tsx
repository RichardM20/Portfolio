import { ArrowUp, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { contactEmail } from "@/lib/config/personal";
import { socialItems } from "@/lib/social";
import type { SocialLinks } from "@/lib/types";

export function Footer({ name, links }: { name?: string; links?: SocialLinks }) {
  const { copy } = useLanguage();
  return (
    <>
      <section id="contacto" className="section-space" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="contact-panel">
            <div className="contact-copy">
              <h2 id="contact-title" className="section-title">{copy.contact.title}</h2>
              <p className="body-text">{copy.contact.lead}</p>
            </div>
            <div className="contact-links">
              <a className="button primary" href={`mailto:${contactEmail}`}><Mail size={18} aria-hidden="true"/>{contactEmail}</a>
              <div className="socials">
                {socialItems(links).map(({ label, href, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer"><Icon size={16} aria-hidden="true"/>{label}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="wrap colophon">
          <span>© {new Date().getFullYear()} {name || "Richard Morales"}</span>
          <a href="#inicio">{copy.contact.back} <ArrowUp size={15} aria-hidden="true"/></a>
        </div>
      </footer>
    </>
  );
}
