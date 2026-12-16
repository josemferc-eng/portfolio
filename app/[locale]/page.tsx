import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Home from "../HomeView";
import { languages, type Locale } from "../i18n";

type Props = { params: Promise<{ locale: string }> };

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

async function routeLanguage(params: Props["params"]) {
  const { locale } = await params;
  const language = languages.find(item => item.locale === locale);
  if (!language) notFound();
  return language;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await routeLanguage(params);
  const description = descriptions[locale];
  const url = `/${locale}`;
  const ogLocales = { en: "en_US", es: "es_419", pt: "pt_BR" };
  const image = {
    url: "/og/jose-manuel-fernandez.png",
    width: 1200,
    height: 630,
    type: "image/png",
    alt: imageAlt[locale],
  };

  return {
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(languages.map(item => [item.lang, `/${item.locale}`])),
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      images: [image],
      url,
      description,
      locale: ogLocales[locale],
      alternateLocale: languages.filter(item => item.locale !== locale).map(item => ogLocales[item.locale]),
    },
    twitter: { card: "summary_large_image", description, images: [image] },
  };
}

export default async function LocalizedHome({ params }: Props) {
  const { locale } = await routeLanguage(params);
  return <Home locale={locale} />;
}
