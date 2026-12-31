import { Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { contactEmail } from "@/lib/config/personal";
import { socialItems } from "@/lib/social";
import type { SocialLinks } from "@/lib/types";

export function HeroSocials({ links }: { links?: SocialLinks }) {
  const { copy } = useLanguage();
  const items = [
    ...socialItems(links).map((item) => ({
      ...item,
      label: `${copy.hero.goTo} ${item.label}`,
      external: true,
    })),
    {
      label: copy.contact.email,
      href: `mailto:${contactEmail}`,
      Icon: Mail,
      external: false,
    },
  ];
  return (
    <ul className="hero-socials">
      {items.map(({ label, href, Icon, external }) => (
        <li key={href}>
          <a
            href={href}
            aria-label={label}
            {...(external && { target: "_blank", rel: "noreferrer" })}
          >
            <Icon size={20} aria-hidden="true" />
          </a>
          <span className="social-tip" aria-hidden="true">
            {label}
          </span>
        </li>
      ))}
    </ul>
  );
}
