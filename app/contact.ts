import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "./SocialIcons";
import type { Locale } from "./i18n";

export const contact = {
  email: "josemfer.c@gmail.com",
  whatsapp: "https://wa.me/5515981611012",
  linkedin: "https://www.linkedin.com/in/jose-manuel-fern%C3%A1ndez-carb%C3%B3-43582244a/",
  github: "https://github.com/josemcarbo",
  cv: (locale: Locale) => `/cv/jose-manuel-fernandez-${locale}.pdf`,
};

export function contactLinks(emailLabel: string) {
  return [
    { label: "LinkedIn", href: contact.linkedin, icon: LinkedInIcon },
    { label: "GitHub", href: contact.github, icon: GitHubIcon },
    { label: "WhatsApp", href: contact.whatsapp, icon: WhatsAppIcon },
    { label: emailLabel, href: `mailto:${contact.email}`, icon: Mail },
  ];
}
