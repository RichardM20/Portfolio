import { Mail, Package } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { contactEmail } from "@/lib/config/personal";
import { socialItems } from "@/lib/social";
import type { SocialLinks } from "@/lib/types";

export function HeroSocials({ links }: { links?: SocialLinks }) {
  const { copy } = useLanguage();
  const [github, linkedin, ...others] = socialItems(links).map(item => ({ ...item, external: true }));
  const items = [
    github,
    linkedin,
    { label: "pub.dev", href: "#opensource", Icon: Package, external: false },
    ...others,
    { label: copy.contact.email, href: `mailto:${contactEmail}`, Icon: Mail, external: false },
  ];
  return (
    <ul className="hero-socials">
      {items.map(({ label, href, Icon, external }) => (
        <li key={href}>
          <a href={href} aria-label={label} title={label} {...(external && { target: "_blank", rel: "noreferrer" })}><Icon size={20} aria-hidden="true"/></a>
        </li>
      ))}
    </ul>
  );
}
