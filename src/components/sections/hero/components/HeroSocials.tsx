import { Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { contactEmail } from "@/lib/config/personal";
import { socialItems } from "@/lib/social";
import type { SocialLinks } from "@/lib/types";

export function HeroSocials({ links }: { links?: SocialLinks }) {
  const { copy } = useLanguage();
  return (
    <ul className="hero-socials">
      {socialItems(links).map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}><Icon size={20} aria-hidden="true"/></a>
        </li>
      ))}
      <li>
        <a className="is-primary" href={`mailto:${contactEmail}`} aria-label={copy.contact.email} title={copy.contact.email}><Mail size={20} aria-hidden="true"/></a>
      </li>
    </ul>
  );
}
