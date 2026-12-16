import Home from "../HomeView";
import { languages, type Locale } from "../i18n";
import { routeLocale, socialMetadata, type LocaleProps } from "./socialMetadata";

const descriptions: Record<Locale, string> = {
  en: "Senior Full-Stack Developer with over 7 years of experience building web and mobile applications, AI-powered solutions and business integrations with React, Node.js and AWS.",
  es: "Más de 7 años desarrollando aplicaciones web y móviles, soluciones de inteligencia artificial e integraciones empresariales con React, Node.js y AWS.",
  pt: "Mais de 7 anos de experiência no desenvolvimento de aplicações web e móveis, soluções de inteligência artificial e integrações empresariais com React, Node.js e AWS.",
};

const imageAlt: Record<Locale, string> = {
  en: "Jose Manuel Fernández, Senior Full-Stack Developer. React, Node.js, AWS and AI. A code symbol on three stacked layers.",
  es: "Jose Manuel Fernández, Senior Full-Stack Developer. React, Node.js, AWS e IA. Un símbolo de código sobre tres capas superpuestas.",
  pt: "Jose Manuel Fernández, Senior Full-Stack Developer. React, Node.js, AWS e IA. Um símbolo de código sobre três camadas sobrepostas.",
};

export function generateStaticParams() {
  return languages.map(({ locale }) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleProps) {
  const locale = await routeLocale(params);
  return socialMetadata(locale, {
    description: descriptions[locale],
    imagePath: "/og/jose-manuel-fernandez.png",
    alt: imageAlt[locale],
  });
}

export default async function LocalizedHome({ params }: LocaleProps) {
  return <Home locale={await routeLocale(params)} />;
}
