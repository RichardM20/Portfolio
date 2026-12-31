import { Github, Linkedin, MessageCircle } from "lucide-react";
import { githubUrl, linkedinUrl } from "@/lib/config/personal";
import type { SocialLinks } from "@/lib/types";

export function socialItems(links?: SocialLinks) {
  return [
    { label: "GitHub", href: links?.github || githubUrl, Icon: Github },
    { label: "LinkedIn", href: links?.linkedin || linkedinUrl, Icon: Linkedin },
    ...(links?.whatsapp
      ? [{ label: "WhatsApp", href: links.whatsapp, Icon: MessageCircle }]
      : []),
  ];
}
